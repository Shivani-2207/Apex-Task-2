<?php
require __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(['ok' => false, 'message' => 'Method not allowed'], 405);
}

$body = read_json_body();
$id   = trim($body['identifier'] ?? '');   // username or email
$pass = (string)($body['password'] ?? '');

if ($id === '' || $pass === '') {
    json_response(['ok' => false, 'message' => 'Enter your credentials'], 422);
}

try {
    $stmt = $pdo->prepare('SELECT id, full_name, username, email, password_hash FROM users WHERE username = ? OR email = ? LIMIT 1');
    $stmt->execute([$id, $id]);
    $user = $stmt->fetch();

    if (!$user || !password_verify($pass, $user['password_hash'])) {
        json_response(['ok' => false, 'message' => 'Invalid username or password'], 401);
    }

    $pdo->prepare('UPDATE users SET last_login = NOW() WHERE id = ?')->execute([$user['id']]);

    $_SESSION['uid']  = $user['id'];
    $_SESSION['name'] = $user['full_name'];

    json_response([
        'ok' => true,
        'message' => 'Welcome back, ' . $user['full_name'],
        'user' => [
            'id'       => $user['id'],
            'name'     => $user['full_name'],
            'username' => $user['username'],
            'email'    => $user['email'],
        ],
    ]);
} catch (Throwable $e) {
    json_response(['ok' => false, 'message' => 'Server error'], 500);
}
