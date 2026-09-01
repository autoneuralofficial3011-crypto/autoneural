<?php
/**
 * POST /api/leads — website enquiry form.
 * Mirrors the Express route in artifacts/api-server/src/routes/leads.ts.
 */

declare(strict_types=1);

require __DIR__ . '/_shared.php';

$body = read_json_body();

$name    = field($body, 'name');
$company = field($body, 'company');
$email   = field($body, 'email');
$phone   = field($body, 'phone');
$service = field($body, 'service');
$message = field($body, 'message');
$source  = field($body, 'source') !== '' ? field($body, 'source') : 'website';

$details = [];

if (mb_strlen($name) < 2 || mb_strlen($name) > 120) {
    $details[] = ['path' => 'name', 'message' => 'Enter your name'];
}
if (mb_strlen($company) > 160) {
    $details[] = ['path' => 'company', 'message' => 'Company name is too long'];
}
if ($email === '' || mb_strlen($email) > 200 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $details[] = ['path' => 'email', 'message' => 'Invalid email address'];
}
if (!valid_phone($phone)) {
    $details[] = ['path' => 'phone', 'message' => 'Enter a valid phone number'];
}
if (mb_strlen($service) < 2 || mb_strlen($service) > 120) {
    $details[] = ['path' => 'service', 'message' => 'Choose what you need'];
}
if (mb_strlen($message) < 10 || mb_strlen($message) > 4000) {
    $details[] = ['path' => 'message', 'message' => 'Tell us a little more (10 characters minimum)'];
}

if ($details !== []) {
    send_validation_error($details);
}

$reference  = reference_id();
$receivedAt = gmdate('c');

$textBody = implode("\n", [
    'New project enquiry from the Autoneural website',
    '',
    'Reference: ' . $reference,
    'Received:  ' . $receivedAt,
    'Page:      ' . $source,
    '',
    'Name:      ' . $name,
    'Company:   ' . ($company !== '' ? $company : 'Not provided'),
    'Email:     ' . $email,
    'Phone:     ' . $phone,
    'Needs:     ' . $service,
    '',
    'Message:',
    $message,
]);

$e = static fn (string $v): string => htmlspecialchars($v, ENT_QUOTES, 'UTF-8');

$row = static function (string $label, string $value) use ($e): string {
    return '<tr>'
        . '<td style="padding:6px 14px 6px 0;color:#7a6b5b;font:500 13px system-ui,sans-serif;white-space:nowrap">' . $e($label) . '</td>'
        . '<td style="padding:6px 0;color:#17110c;font:600 14px system-ui,sans-serif">' . $e($value) . '</td>'
        . '</tr>';
};

$htmlBody = '<div style="font-family:system-ui,-apple-system,sans-serif;max-width:640px">'
    . '<p style="margin:0 0 4px;font:700 12px system-ui;letter-spacing:.14em;text-transform:uppercase;color:#d36a26">New enquiry</p>'
    . '<h2 style="margin:0 0 18px;font-size:22px;color:#17110c">' . $e($name)
    . ($company !== '' ? ' &mdash; ' . $e($company) : '') . '</h2>'
    . '<table style="border-collapse:collapse;margin-bottom:20px">'
    . $row('Reference', $reference)
    . $row('Received', $receivedAt)
    . $row('Page', $source)
    . $row('Email', $email)
    . $row('Phone', $phone)
    . $row('Needs', $service)
    . '</table>'
    . '<div style="border-left:3px solid #d36a26;padding:4px 0 4px 14px">'
    . '<p style="margin:0;white-space:pre-wrap;font-size:14px;line-height:1.7;color:#3b332b">' . $e($message) . '</p>'
    . '</div>'
    . '<p style="margin:22px 0 0;font-size:12px;color:#9a8d80">Reply directly to this email to reach ' . $e($name) . '.</p>'
    . '</div>';

$subject = 'New enquiry — ' . $name
    . ($company !== '' ? ' (' . $company . ')' : '')
    . ' · ' . $service;

log_submission($reference, $textBody);
$delivered = deliver_mail($subject, $textBody, $htmlBody, $email);

send_json(201, [
    'reference'  => $reference,
    'receivedAt' => $receivedAt,
    'delivered'  => $delivered,
]);
