<?php
declare(strict_types=1);
session_set_cookie_params(['httponly'=>true,'samesite'=>'Lax','path'=>'/']);
session_start();

function voltar(): void { header('Location: index.html#contato'); exit; }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') voltar();
if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 8192) voltar();
if (!empty($_POST['website'] ?? '')) voltar(); // honeypot anti-spam
$token = $_POST['csrf_token'] ?? '';
if (!is_string($token) || empty($_SESSION['csrf_token']) || !hash_equals($_SESSION['csrf_token'], $token)) voltar();

$name = trim((string)($_POST['name'] ?? ''));
$email = trim((string)($_POST['email'] ?? ''));
$comment = trim((string)($_POST['comment'] ?? ''));

if ($name === '' || mb_strlen($name) > 80
    || $email === '' || mb_strlen($email) > 120 || !filter_var($email, FILTER_VALIDATE_EMAIL)
    || $comment === '' || mb_strlen($comment) > 1000) {
    voltar();
}
$_SESSION['formData'] = ['name'=>$name,'email'=>$email,'comment'=>$comment];
$_SESSION['csrf_token'] = bin2hex(random_bytes(32)); // rotaciona após uso
header('Location: confirmation.php');
exit;
