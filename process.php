<?php
declare(strict_types=1);
ini_set('session.use_strict_mode','1');
ini_set('session.use_only_cookies','1');
session_set_cookie_params(['httponly'=>true,'samesite'=>'Lax','path'=>'/','secure'=>(!empty($_SERVER['HTTPS'])&&$_SERVER['HTTPS']!=='off')]);
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: strict-origin-when-cross-origin');
header('X-Frame-Options: SAMEORIGIN');
session_start();

function voltar(): void { header('Location: index.html#contato'); exit; }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') voltar();
if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 8192) voltar();
if (!empty($_POST['website'] ?? '')) voltar(); // honeypot anti-spam
$token = $_POST['csrf_token'] ?? '';
if (!is_string($token) || empty($_SESSION['csrf_token']) || !hash_equals($_SESSION['csrf_token'], $token)) voltar();

foreach (['name','email','comment'] as $field) {
    if (isset($_POST[$field]) && !is_string($_POST[$field])) voltar();
}
$name = trim($_POST['name'] ?? '');
$email = trim($_POST['email'] ?? '');
$comment = trim($_POST['comment'] ?? '');

if ($name === '' || mb_strlen($name) > 80
    || $email === '' || mb_strlen($email) > 120 || !filter_var($email, FILTER_VALIDATE_EMAIL)
    || $comment === '' || mb_strlen($comment) > 1000) {
    voltar();
}
$_SESSION['formData'] = ['name'=>$name,'email'=>$email,'comment'=>$comment];
$_SESSION['csrf_token'] = bin2hex(random_bytes(32)); // rotaciona após uso
header('Location: confirmation.php');
exit;
