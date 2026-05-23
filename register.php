<?php
require __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(['ok' => false, 'message' => 'Method not allowed'], 405);
}

$body = read_json_body();
$full = trim($body['fullName'] ?? '');
$user = trim($body['username'] ?? '');
$mail = trim($body['email'] ?? '');
$pass = (string)($body['password'] ?? '');

if ($full === '' || $user === '' || $mail === '' || $pass === '') {
    json_response(['ok' => false, 'message' => 'All fields are required'], 422);
}
if (!filter_var($mail, FILTER_VALIDATE_EMAIL)) {
    json_response(['ok' => false, 'message' => 'Invalid email'], 422);
}
if (strlen($pass) < 8) {
    json_response(['ok' => false, 'message' => 'Password must be at least 8 characters'], 422);
}

try {
    $stmt = $pdo->prepare('SELECT id FROM users WHERE username = ? OR email = ? LIMIT 1');
    $stmt->execute([$user, $mail]);
    if ($stmt->fetch()) {
        json_response(['ok' => false, 'message' => 'Username or email already taken'], 409);
    }

    $hash = password_hash($pass, PASSWORD_BCRYPT);
    $ins  = $pdo->prepare('INSERT INTO users (full_name, username, email, password_hash) VALUES (?, ?, ?, ?)');
    $ins->execute([$full, $user, $mail, $hash]);

    json_response(['ok' => true, 'message' => 'Account created successfully']);
} catch (Throwable $e) {
    json_response(['ok' => false, 'message' => 'Server error'], 500);
}
