<?php
/**
 * GitHub Webhook Handler
 * Receives push events from GitHub and triggers deployment
 * 
 * Setup:
 * 1. Copy to: /project_root/public/webhook.php
 * 2. In GitHub Repo > Settings > Webhooks > Add Webhook
 *    - Payload URL: https://timetochoose.messehuambo.com/webhook.php
 *    - Content type: application/json
 *    - Secret: generate one and add to $github_secret below
 *    - Events: Push events
 */

// ============ CONFIGURATION ============
$github_secret = 'your_webhook_secret_here'; // Change this!
$branch = 'main';
$project_root = dirname(dirname(__FILE__)); // Parent of public/
$deploy_script = $project_root . '/webhook-deploy.sh';

// ============ LOGGING ============
$log_file = '/tmp/webhook-' . date('Y-m-d_H-i-s') . '.log';
function log_msg($msg) {
    global $log_file;
    $timestamp = date('Y-m-d H:i:s');
    file_put_contents($log_file, "[$timestamp] $msg\n", FILE_APPEND);
}

// ============ SECURITY CHECKS ============

// Check if webhook script exists
if (!file_exists($deploy_script)) {
    http_response_code(404);
    log_msg("Deploy script not found: $deploy_script");
    die(json_encode(['error' => 'Deploy script not found']));
}

// Verify GitHub signature
$signature = $_SERVER['HTTP_X_HUB_SIGNATURE_256'] ?? '';
$payload = file_get_contents('php://input');

if (function_exists('hash_hmac')) {
    $expected_signature = 'sha256=' . hash_hmac('sha256', $payload, $github_secret);
    if (!hash_equals($signature, $expected_signature)) {
        http_response_code(401);
        log_msg("Invalid signature");
        die(json_encode(['error' => 'Invalid signature']));
    }
}

// Parse payload
$data = json_decode($payload, true);
if (!$data) {
    http_response_code(400);
    log_msg("Invalid JSON payload");
    die(json_encode(['error' => 'Invalid JSON']));
}

// Check if push event
if ($data['ref'] !== "refs/heads/$branch") {
    http_response_code(202);
    log_msg("Ignoring push to branch: " . $data['ref']);
    die(json_encode(['status' => 'ignored', 'reason' => 'wrong branch']));
}

// ============ TRIGGER DEPLOYMENT ============

log_msg("Deployment triggered from GitHub");
log_msg("Branch: " . $data['ref']);
log_msg("Pusher: " . $data['pusher']['name']);
log_msg("Commits: " . count($data['commits']));

// Execute deploy script in background
$output = shell_exec("nohup bash $deploy_script > /tmp/deploy-output.log 2>&1 &");

http_response_code(202);
echo json_encode([
    'status' => 'deploying',
    'message' => 'Deployment started',
    'log' => $log_file
]);

log_msg("Deploy script executed");
?>
