// =============================================================================
// PRE-REQUEST SCRIPTS untuk Postman Collection WL-Menu API
// =============================================================================

// 1. Auto-generate request timestamp
pm.globals.set("timestamp", new Date().toISOString());

// 2. Helper function untuk generate random data
function getRandomEmail() {
  const timestamp = Date.now();
  return `test_${timestamp}@wlmenu.com`;
}

function getRandomString(length = 8) {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// 3. Auto-set Authorization header jika ada access token
const accessToken = pm.environment.get("access_token");
if (accessToken && pm.request.headers.has("Authorization")) {
  pm.request.headers.upsert({
    key: "Authorization",
    value: `Bearer ${accessToken}`,
  });
}

// 4. Specific scripts untuk endpoint tertentu
const requestName = pm.info.requestName;
const url = pm.request.url.toString();

// Login endpoint - clear tokens sebelum login
if (requestName.includes("Login") || url.includes("/login")) {
  pm.environment.unset("access_token");
  pm.environment.unset("refresh_token");
  pm.environment.unset("user_id");
  pm.environment.unset("user_role");

  console.log("🔑 Login request - tokens cleared");
}

// Register/Create User endpoint - generate random data
if (
  requestName.includes("Register") ||
  requestName.includes("Create User") ||
  url.includes("/users")
) {
  if (pm.request.method === "POST") {
    pm.environment.set("random_email", getRandomEmail());
    pm.environment.set("random_username", `user_${getRandomString(6)}`);
    pm.environment.set("random_fullname", `Test User ${getRandomString(4)}`);

    console.log("👤 User creation request - random data generated");
  }
}

// Menu/Session/Order endpoints - pastikan ada auth token
if (
  url.includes("/menu") ||
  url.includes("/sessions") ||
  url.includes("/orders")
) {
  if (!accessToken) {
    console.warn("⚠️  No access token found - this request might fail");
  }
}

// Set Content-Type untuk request dengan body
if (pm.request.body && pm.request.body.mode === "raw") {
  pm.request.headers.upsert({
    key: "Content-Type",
    value: "application/json",
  });
}

// Log request info
console.log(`📤 ${pm.request.method} ${pm.request.url}`);
if (accessToken) {
  console.log(`🔐 Using token: ${accessToken.substring(0, 20)}...`);
}
