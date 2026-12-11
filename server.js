const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");

const ROOT = __dirname;
const MAX_BODY_BYTES = 16 * 1024;

loadEnvFile();

const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".webp": "image/webp",
};

function loadEnvFile() {
  const envPath = path.join(ROOT, ".env");
  if (!fs.existsSync(envPath)) return;

  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!match || Object.hasOwn(process.env, match[1])) continue;
    let value = match[2];
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    process.env[match[1]] = value;
  }
}

function sendJson(response, status, data) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });
  response.end(JSON.stringify(data));
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    let tooLarge = false;

    request.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        tooLarge = true;
        return;
      }
      chunks.push(chunk);
    });
    request.on("end", () => {
      if (tooLarge) return reject(Object.assign(new Error("Request too large."), { status: 413 }));
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        reject(Object.assign(new Error("Invalid JSON."), { status: 400 }));
      }
    });
    request.on("error", reject);
  });
}

async function submitLead(request, response) {
  if (!process.env.GOOGLE_SCRIPT_URL || !process.env.GOOGLE_FORM_SECRET) {
    return sendJson(response, 503, { ok: false, error: "Lead service is not configured." });
  }

  let scriptUrl;
  try {
    scriptUrl = new URL(process.env.GOOGLE_SCRIPT_URL);
  } catch {
    return sendJson(response, 503, { ok: false, error: "Google Apps Script URL is invalid." });
  }
  if (scriptUrl.protocol !== "https:" || scriptUrl.hostname !== "script.google.com" ||
      !/^\/macros\/s\/[^/]+\/exec$/.test(scriptUrl.pathname)) {
    return sendJson(response, 503, { ok: false, error: "Google Apps Script URL is invalid." });
  }

  let lead;
  try {
    lead = await readJsonBody(request);
  } catch (error) {
    return sendJson(response, error.status || 400, { ok: false, error: error.message });
  }

  // Ignore automated submissions caught by the hidden honeypot field.
  if (String(lead.website || "").trim()) {
    return sendJson(response, 200, { ok: true });
  }

  const name = String(lead.name || "").trim();
  const phone = String(lead.phone || "").trim();
  const email = String(lead.email || "").trim();
  const interest = String(lead.interest || "").trim();
  const message = String(lead.message || "").trim();
  if (!name || !/^[0-9+\s()-]{8,20}$/.test(phone) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !interest || lead.consent !== true) {
    return sendJson(response, 400, { ok: false, error: "Required fields or consent are missing." });
  }

  try {
    const formFields = new URLSearchParams({
      // Existing Sheet1 uses lowercase headers; retain title-case aliases too.
      name: name.slice(0, 120),
      phone: phone.slice(0, 24),
      email: email.slice(0, 254),
      interest: interest.slice(0, 80),
      message: message.slice(0, 2000),
      Name: name.slice(0, 120),
      Phone: phone.slice(0, 24),
      Email: email.slice(0, 254),
      Interest: interest.slice(0, 80),
      Message: message.slice(0, 2000),
      Consent: "Yes",
      "Consent Recorded At": new Date().toISOString(),
      "Page URL": String(lead.pageUrl || "").slice(0, 1000),
      Source: String(lead.source || "Godrej Samaris website").slice(0, 120),
      website: "",
      secret: process.env.GOOGLE_FORM_SECRET,
    });
    const upstream = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: formFields,
      signal: AbortSignal.timeout(15000),
    });

    const body = await upstream.text();
    let result;
    try {
      result = JSON.parse(body);
    } catch {
      const missingFunction = body.match(/Script function not found:\s*([A-Za-z0-9_]+)/);
      if (missingFunction) {
        return sendJson(response, 502, {
          ok: false,
          error: `The Apps Script deployment is missing ${missingFunction[1]}(). Deploy the latest Code.gs version and verify GOOGLE_SCRIPT_URL.`,
        });
      }
      return sendJson(response, 502, { ok: false, error: "Google Sheets service returned an invalid response." });
    }

    const success = result.ok === true || result.result === "success" || result.result === "spam_ignored";
    if (!upstream.ok || !success) {
      const upstreamError = String(result.error || "");
      if (/Invalid argument:\s*id/i.test(upstreamError)) {
        return sendJson(response, 502, {
          ok: false,
          error: "The Apps Script Sheet ID is missing. Run initialSetup() from the bound Sheet, then deploy its latest version.",
        });
      }
      if (/Unauthorized/i.test(upstreamError)) {
        return sendJson(response, 502, {
          ok: false,
          error: "The Apps Script secret does not match GOOGLE_FORM_SECRET in the server environment.",
        });
      }
      return sendJson(response, 502, { ok: false, error: "Google Sheets could not save this enquiry." });
    }
    return sendJson(response, 200, { ok: true });
  } catch {
    return sendJson(response, 502, { ok: false, error: "Could not reach the Google Sheets service." });
  }
}

function staticFile(request, response, pathname) {
  let relativePath;
  try {
    relativePath = decodeURIComponent(pathname);
  } catch {
    response.writeHead(400).end("Bad request");
    return;
  }

  if (relativePath === "/") relativePath = "/index.html";
  const isRootAsset = ["/index.html", "/style.css", "/script.js", "/robots.txt", "/sitemap.xml"].includes(relativePath);
  const isImage = /^\/images\/[A-Za-z0-9._-]+$/.test(relativePath);
  if (!isRootAsset && !isImage) {
    response.writeHead(404).end("Not found");
    return;
  }

  const filePath = path.join(ROOT, relativePath.slice(1));
  fs.readFile(filePath, (error, data) => {
    if (error) {
      response.writeHead(404).end("Not found");
      return;
    }
    response.writeHead(200, {
      "Content-Type": MIME_TYPES[path.extname(filePath).toLowerCase()] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
    });
    response.end(request.method === "HEAD" ? undefined : data);
  });
}

const server = http.createServer((request, response) => {
  const url = new URL(request.url, "http://localhost");
  if (url.pathname === "/api/leads") {
    if (request.method !== "POST") return sendJson(response, 405, { ok: false, error: "Method not allowed." });
    if (!request.headers["content-type"]?.startsWith("application/json")) {
      return sendJson(response, 415, { ok: false, error: "Expected JSON." });
    }
    return submitLead(request, response);
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405).end("Method not allowed");
    return;
  }
  staticFile(request, response, url.pathname);
});

const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || (process.env.PORT ? "0.0.0.0" : "127.0.0.1");
server.listen(port, host, () => {
  console.log(`Godrej Samaris site running on port ${port}.`);
});
