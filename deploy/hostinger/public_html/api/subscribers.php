<?php
/**
 * POST /api/subscribers — newsletter sign-up.
 * Mirrors artifacts/api-server/src/routes/subscribers.ts.
 */

declare(strict_types=1);

require __DIR__ . '/_shared.php';

$body = read_json_body();

$email  = strtolower(field($body, 'email'));
$source = field($body, 'source') !== '' ? field($body, 'source') : 'footer';

if ($email === '' || mb_strlen($email) > 200 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    send_validation_error([['path' => 'email', 'message' => 'Invalid email address']]);
}

$e = static fn (string $v): string => htmlspecialchars($v, ENT_QUOTES, 'UTF-8');

$textBody = "New newsletter subscriber\n\nEmail:  $email\nSource: $source";
$htmlBody = '<p style="font:400 14px system-ui,sans-serif">New newsletter subscriber: '
    . '<strong>' . $e($email) . '</strong> (from ' . $e($source) . ')</p>';

log_submission('SUB-' . $email, $textBody);
$delivered = deliver_mail('Newsletter sign-up — ' . $email, $textBody, $htmlBody, $email);

send_json(201, ['email' => $email, 'delivered' => $delivered]);
