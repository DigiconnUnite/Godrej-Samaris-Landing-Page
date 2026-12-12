<?php
/**
 * Google Maps Platform PHP Configuration & Server-Side Helpers
 * -------------------------------------------------------------------------
 * Use this file on any Apache / Nginx / cPanel PHP server when hosting the
 * pure HTML/CSS/JS site (index.html + style.css + script.js) without Vite.
 *
 * How to configure your API key on a PHP server (pick any one method):
 *   1. Set environment variable GOOGLE_MAPS_API_KEY (or VITE_GOOGLE_MAPS_API_KEY)
 *      in Apache SetEnv / Nginx fastcgi_param / hosting panel.
 *   2. Place a `.env` file in the site root (or parent folder) containing:
 *      GOOGLE_MAPS_API_KEY=your_restricted_google_maps_api_key
 *
 * IMPORTANT: Restrict your browser API key in Google Cloud Console by
 * HTTP referrer (e.g., https://yourdomain.com/*) and enabled APIs
 * (Maps JavaScript API, Places API (New), Routes API).
 */

declare(strict_types=1);

/**
 * Loads key=value pairs from a nearby .env file without overwriting real env vars.
 */
function loadDotEnvIfPresent(array $candidatePaths): array
{
    $vars = [];
    foreach ($candidatePaths as $envPath) {
        if (!is_string($envPath) || !is_file($envPath) || !is_readable($envPath)) {
            continue;
        }
        $lines = file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
        if ($lines === false) {
            continue;
        }
        foreach ($lines as $line) {
            $trimmed = trim($line);
            if ($trimmed === '' || str_starts_with($trimmed, '#')) {
                continue;
            }
            $eqPos = strpos($trimmed, '=');
            if ($eqPos === false) {
                continue;
            }
            $key = trim(substr($trimmed, 0, $eqPos));
            $val = trim(substr($trimmed, $eqPos + 1));
            $val = trim($val, "\"'");
            if ($key !== '' && !isset($vars[$key])) {
                $vars[$key] = $val;
            }
        }
        break;
    }
    return $vars;
}

/**
 * Resolves the Google Maps API key from server environment variables or .env.
 */
function resolveGoogleMapsApiKey(): string
{
    $envKeys = ['GOOGLE_MAPS_API_KEY', 'VITE_GOOGLE_MAPS_API_KEY'];
    foreach ($envKeys as $name) {
        $val = $_ENV[$name] ?? $_SERVER[$name] ?? getenv($name);
        if (is_string($val) && trim($val) !== '') {
            return trim($val);
        }
    }

    $dotEnv = loadDotEnvIfPresent([
        __DIR__ . '/.env',
        dirname(__DIR__) . '/.env',
    ]);
    foreach ($envKeys as $name) {
        if (!empty($dotEnv[$name])) {
            return trim((string) $dotEnv[$name]);
        }
    }

    return '';
}

/**
 * Optional Server-Side Helper: Compute Google Routes API distance & travel time via PHP cURL
 * using a server-side (IP-restricted) API key if needed for backend lead enrichment.
 */
function fetchRouteSummaryServerSide(
    string $apiKey,
    float $originLat,
    float $originLng,
    float $destLat,
    float $destLng,
    string $travelMode = 'DRIVE'
): ?array {
    if ($apiKey === '' || !function_exists('curl_init')) {
        return null;
    }

    $payload = json_encode([
        'origin' => ['location' => ['latLng' => ['latitude' => $originLat, 'longitude' => $originLng]]],
        'destination' => ['location' => ['latLng' => ['latitude' => $destLat, 'longitude' => $destLng]]],
        'travelMode' => $travelMode,
        'languageCode' => 'en',
        'units' => 'METRIC',
    ], JSON_THROW_ON_ERROR);

    $ch = curl_init('https://routes.googleapis.com/directions/v2:computeRoutes');
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 8,
        CURLOPT_HTTPHEADER => [
            'Content-Type: application/json',
            'X-Goog-Api-Key: ' . $apiKey,
            'X-Goog-FieldMask: routes.duration,routes.distanceMeters',
        ],
        CURLOPT_POSTFIELDS => $payload,
    ]);

    $response = curl_exec($ch);
    $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($status !== 200 || !is_string($response)) {
        return null;
    }

    $decoded = json_decode($response, true);
    $route = $decoded['routes'][0] ?? null;
    if (!is_array($route)) {
        return null;
    }

    return [
        'distanceMeters' => $route['distanceMeters'] ?? null,
        'duration' => $route['duration'] ?? null,
    ];
}

// When requested directly via HTTP (e.g., fetch('./api/maps-config.php') from script.js),
// return JSON configuration without hardcoding keys in static JS/HTML.
if (PHP_SAPI !== 'cli' && realpath($_SERVER['SCRIPT_FILENAME'] ?? '') === __FILE__) {
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store, no-cache, must-revalidate');
    header('X-Content-Type-Options: nosniff');

    $apiKey = resolveGoogleMapsApiKey();
    echo json_encode([
        'ok' => $apiKey !== '',
        'apiKey' => $apiKey,
    ], JSON_UNESCAPED_SLASHES);
    exit;
}
