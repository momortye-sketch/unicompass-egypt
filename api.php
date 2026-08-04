<?php
// api.php - A 100% cPanel-compatible PHP backend for UniCompass
error_reporting(0);
ini_set('display_errors', 0);

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

// Handle preflight CORS requests
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Save database file safely in parent folder if possible, or as a protected php file
$DB_FILE = dirname(__DIR__) . '/unicompass_users.json';
// Fallback if parent directory is not writable
if (!is_writable(dirname($DB_FILE)) && !file_exists($DB_FILE)) {
    $DB_FILE = __DIR__ . '/unicompass_users.json';
}

$JWT_SECRET = "unicompass_super_secret_key_123";

// Helper to get DB
function getDB() {
    global $DB_FILE;
    if (!file_exists($DB_FILE)) {
        return array('users' => array(), 'user_data' => array());
    }
    $content = @file_get_contents($DB_FILE);
    $data = json_decode($content, true);
    return is_array($data) ? $data : array('users' => array(), 'user_data' => array());
}

// Helper to save DB
function saveDB($data) {
    global $DB_FILE;
    @file_put_contents($DB_FILE, json_encode($data));
}

// Very simple Token generator (simulating JWT for frontend compatibility)
function createToken($user) {
    global $JWT_SECRET;
    $header = json_encode(array('typ' => 'JWT', 'alg' => 'HS256'));
    $payload = json_encode(array('id' => $user['id'], 'name' => $user['name']));
    $base64UrlHeader = str_replace(array('+', '/', '='), array('-', '_', ''), base64_encode($header));
    $base64UrlPayload = str_replace(array('+', '/', '='), array('-', '_', ''), base64_encode($payload));
    $signature = hash_hmac('sha256', $base64UrlHeader . "." . $base64UrlPayload, $JWT_SECRET, true);
    $base64UrlSignature = str_replace(array('+', '/', '='), array('-', '_', ''), base64_encode($signature));
    return $base64UrlHeader . "." . $base64UrlPayload . "." . $base64UrlSignature;
}

// Very simple Token verifier
function verifyToken() {
    global $JWT_SECRET;
    $auth = '';
    if (function_exists('apache_request_headers')) {
        $headers = apache_request_headers();
        $auth = isset($headers['Authorization']) ? $headers['Authorization'] : (isset($headers['authorization']) ? $headers['authorization'] : '');
    }
    if (!$auth && isset($_SERVER['HTTP_AUTHORIZATION'])) {
        $auth = $_SERVER['HTTP_AUTHORIZATION'];
    }
    
    if (!$auth || !preg_match('/Bearer\s(\S+)/', $auth, $matches)) {
        http_response_code(401);
        echo json_encode(array('error' => 'Access denied. No token provided.'));
        exit();
    }
    
    $token = $matches[1];
    $parts = explode('.', $token);
    if (count($parts) !== 3) {
        http_response_code(403);
        echo json_encode(array('error' => 'Invalid token format.'));
        exit();
    }
    
    $signature = hash_hmac('sha256', $parts[0] . "." . $parts[1], $JWT_SECRET, true);
    $base64UrlSignature = str_replace(array('+', '/', '='), array('-', '_', ''), base64_encode($signature));
    
    if ($base64UrlSignature !== $parts[2]) {
        http_response_code(403);
        echo json_encode(array('error' => 'Invalid token signature.'));
        exit();
    }
    
    $payload = json_decode(base64_decode(str_replace(array('-', '_'), array('+', '/'), $parts[1])), true);
    return $payload;
}

// Simple Router
$uri = isset($_GET['route']) ? $_GET['route'] : $_SERVER['REQUEST_URI'];
$method = $_SERVER['REQUEST_METHOD'];

// Parse incoming JSON
$inputJSON = file_get_contents('php://input');
$req = json_decode($inputJSON, true);
if (!is_array($req)) $req = array();

if (strpos($uri, 'register') !== false && $method === 'POST') {
    $name = isset($req['name']) ? trim($req['name']) : '';
    $email = isset($req['email']) ? trim($req['email']) : '';
    $password = isset($req['password']) ? trim($req['password']) : '';
    
    if (!$name || !$email || !$password) {
        http_response_code(400);
        echo json_encode(array('error' => 'All fields are required.'));
        exit();
    }
    
    $db = getDB();
    foreach ($db['users'] as $u) {
        if ($u['email'] === $email) {
            http_response_code(400);
            echo json_encode(array('error' => 'Email already exists.'));
            exit();
        }
    }
    
    $hashedPassword = password_hash($password, PASSWORD_BCRYPT);
    $newId = 1;
    if (count($db['users']) > 0) {
        $ids = array();
        foreach ($db['users'] as $u) {
            $ids[] = $u['id'];
        }
        $newId = max($ids) + 1;
    }
    
    $newUser = array('id' => $newId, 'name' => $name, 'email' => $email, 'password' => $hashedPassword);
    $db['users'][] = $newUser;
    saveDB($db);
    
    $token = createToken($newUser);
    echo json_encode(array('token' => $token, 'user' => array('id' => $newId, 'name' => $name, 'email' => $email)));
    exit();
}

if (strpos($uri, 'login') !== false && $method === 'POST') {
    $email = isset($req['email']) ? trim($req['email']) : '';
    $password = isset($req['password']) ? trim($req['password']) : '';
    
    if (!$email || !$password) {
        http_response_code(400);
        echo json_encode(array('error' => 'Email and password required.'));
        exit();
    }
    
    $db = getDB();
    $foundUser = null;
    foreach ($db['users'] as $u) {
        if ($u['email'] === $email) {
            $foundUser = $u;
            break;
        }
    }
    
    if (!$foundUser) {
        http_response_code(400);
        echo json_encode(array('error' => 'User not found.'));
        exit();
    }
    
    if (!password_verify($password, $foundUser['password'])) {
        http_response_code(400);
        echo json_encode(array('error' => 'Invalid credentials.'));
        exit();
    }
    
    $token = createToken($foundUser);
    echo json_encode(array('token' => $token, 'user' => array('id' => $foundUser['id'], 'name' => $foundUser['name'], 'email' => $foundUser['email'])));
    exit();
}

if (strpos($uri, 'user/data') !== false) {
    $user = verifyToken();
    $db = getDB();
    
    if ($method === 'GET') {
        $foundRow = null;
        foreach ($db['user_data'] as $ud) {
            if ($ud['user_id'] === $user['id']) {
                $foundRow = $ud;
                break;
            }
        }
        
        if (!$foundRow) {
            echo json_encode(array('bookmarked_unis' => '[]', 'kanban_state' => '{}'));
            exit();
        }
        
        echo json_encode(array(
            'bookmarked_unis' => $foundRow['bookmarked_unis'],
            'kanban_state' => $foundRow['kanban_state']
        ));
        exit();
    }
    
    if ($method === 'POST') {
        $b_unis = isset($req['bookmarked_unis']) ? (is_string($req['bookmarked_unis']) ? $req['bookmarked_unis'] : json_encode($req['bookmarked_unis'])) : '[]';
        $k_state = isset($req['kanban_state']) ? (is_string($req['kanban_state']) ? $req['kanban_state'] : json_encode($req['kanban_state'])) : '{}';
        
        $foundIndex = -1;
        foreach ($db['user_data'] as $index => $ud) {
            if ($ud['user_id'] === $user['id']) {
                $foundIndex = $index;
                break;
            }
        }
        
        if ($foundIndex >= 0) {
            $db['user_data'][$foundIndex]['bookmarked_unis'] = $b_unis;
            $db['user_data'][$foundIndex]['kanban_state'] = $k_state;
        } else {
            $db['user_data'][] = array(
                'user_id' => $user['id'],
                'bookmarked_unis' => $b_unis,
                'kanban_state' => $k_state
            );
        }
        
        saveDB($db);
        echo json_encode(array('success' => true));
        exit();
    }
}

// 404 Fallback
http_response_code(404);
echo json_encode(array('error' => 'API endpoint not found.'));
?>
