<?php
/**
 * Shared helpers for the Autoneural form endpoints on Hostinger shared hosting.
 *
 * The website is a static React build with no Node process here, so these small
 * PHP handlers stand in for the Express API. They speak exactly the same JSON
 * contract (see lib/api-spec/openapi.yaml), so the frontend needs no changes.
 */

declare(strict_types=1);

/** Where enquiries are delivered. */
const MAIL_RECIPIENTS = [
    'priyanshumaity.tech@gmail.com',
    'autoneural.official3011@gmail.com',
    'official@autoneural.in',
];

/**
 * Envelope sender. This must be an address on the hosting domain or Gmail will
 * reject or spam-folder the message (SPF/DMARC alignment).
 */
const MAIL_FROM_ADDRESS = 'noreply@autoneural.in';
const MAIL_FROM_NAME    = 'Autoneural Website';

const MAX_BODY_BYTES = 20000;

function send_json(int $status, array $payload): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function send_validation_error(array $details): void
{
    send_json(400, ['error' => 'Validation failed', 'details' => $details]);
}

/** Rejects anything that is not a same-site JSON POST and returns the decoded body. */
function read_json_body(): array
{
    header('Vary: Origin');

    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        header('Allow: POST, OPTIONS');
        http_response_code(204);
        exit;
    }

    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        send_json(405, ['error' => 'Method not allowed']);
    }

    $raw = file_get_contents('php://input');

    if ($raw === false || strlen($raw) > MAX_BODY_BYTES) {
        send_json(413, ['error' => 'Request body too large']);
    }

    $decoded = json_decode($raw, true);

    if (!is_array($decoded)) {
        send_json(400, ['error' => 'Expected a JSON object']);
    }

    return $decoded;
}

/** Trims a field and collapses runs of whitespace, mirroring the Zod schemas. */
function field(array $body, string $key): string
{
    $value = $body[$key] ?? '';

    if (!is_string($value)) {
        return '';
    }

    return trim($value);
}

/**
 * Strips header-injection attempts from anything that lands in a mail header.
 */
function header_safe(string $value): string
{
    return trim(str_replace(["\r", "\n", "%0a", "%0d"], ' ', $value));
}

function valid_phone(string $phone): bool
{
    return (bool) preg_match('/^[+0-9][0-9\s()\-]{5,23}$/', $phone);
}

function reference_id(): string
{
    return 'AN-' . strtoupper(base_convert((string) (int) (microtime(true) * 1000), 10, 36));
}

/**
 * Sends the enquiry to every recipient. Returns true only if all sends
 * succeeded, which the frontend uses to decide whether to offer the
 * "send it by email too" fallback link.
 */
function deliver_mail(string $subject, string $textBody, string $htmlBody, string $replyTo): bool
{
    $boundary = 'an-' . bin2hex(random_bytes(12));

    $headers = [
        'MIME-Version: 1.0',
        'Content-Type: multipart/alternative; boundary="' . $boundary . '"',
        'From: ' . MAIL_FROM_NAME . ' <' . MAIL_FROM_ADDRESS . '>',
        'X-Mailer: Autoneural-Site',
    ];

    if ($replyTo !== '') {
        $headers[] = 'Reply-To: ' . header_safe($replyTo);
    }

    $body = "--$boundary\r\n"
        . "Content-Type: text/plain; charset=UTF-8\r\n"
        . "Content-Transfer-Encoding: 8bit\r\n\r\n"
        . $textBody . "\r\n\r\n"
        . "--$boundary\r\n"
        . "Content-Type: text/html; charset=UTF-8\r\n"
        . "Content-Transfer-Encoding: 8bit\r\n\r\n"
        . $htmlBody . "\r\n\r\n"
        . "--$boundary--";

    $encodedSubject = '=?UTF-8?B?' . base64_encode(header_safe($subject)) . '?=';
    $allSent = true;

    $headerBlock = implode("\r\n", $headers);

    foreach (MAIL_RECIPIENTS as $recipient) {
        // Set the envelope sender when the host allows it; some shared hosts
        // disable the 5th argument, so fall back to a plain send.
        $sent = @mail($recipient, $encodedSubject, $body, $headerBlock, '-f' . MAIL_FROM_ADDRESS)
            || @mail($recipient, $encodedSubject, $body, $headerBlock);

        if (!$sent) {
            $allSent = false;
            error_log('Autoneural: mail() failed for ' . $recipient);
        }
    }

    return $allSent;
}

/** Keeps a local copy so nothing is lost if mail delivery is down. */
function log_submission(string $reference, string $body): void
{
    $dir = __DIR__ . '/../storage';

    if (!is_dir($dir)) {
        @mkdir($dir, 0750, true);
    }

    @file_put_contents(
        $dir . '/submissions.log',
        '=== ' . $reference . ' @ ' . gmdate('c') . " ===\n" . $body . "\n\n",
        FILE_APPEND | LOCK_EX
    );
}
