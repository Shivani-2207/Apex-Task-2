<?php

require __DIR__ . '/db.php';

$field = $_GET['field'] ?? '';
$value = trim($_GET['value'] ?? '');

if (!in_array($field, ['username', 'email']) || $value === '') {
    json_response([
        'ok' => false,
        'available' => false
    ], 422);
}

$stmt = $pdo->prepare("SELECT id FROM users WHERE $field = ? LIMIT 1");
$stmt->execute([$value]);

$exists = $stmt->fetch();

json_response([
    'ok' => true,
    'available' => !$exists
]);