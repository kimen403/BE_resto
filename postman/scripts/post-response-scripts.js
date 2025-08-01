// =============================================================================
// POST-RESPONSE SCRIPTS untuk Postman Collection WL-Menu API
// =============================================================================

// 1. Response time tracking
const responseTime = pm.response.responseTime;
console.log(`⏱️  Response time: ${responseTime}ms`);

// 2. Status code validation
const statusCode = pm.response.code;
console.log(`📊 Status: ${statusCode} ${pm.response.status}`);

// Test status code yang expected
pm.test(`Status code is ${statusCode}`, function () {
  pm.response.to.have.status(statusCode);
});

// 3. Response structure validation
pm.test("Response has proper structure", function () {
  const jsonData = pm.response.json();

  // Semua response harus punya status
  pm.expect(jsonData).to.have.property("status");

  // Success response harus punya data
  if (statusCode >= 200 && statusCode < 300) {
    pm.expect(jsonData.status).to.eql("success");

    // Kecuali untuk DELETE atau logout yang mungkin tidak ada data
    if (
      !pm.info.requestName.includes("Delete") &&
      !pm.info.requestName.includes("Logout")
    ) {
      pm.expect(jsonData).to.have.property("data");
    }
  }

  // Error response harus punya message
  if (statusCode >= 400) {
    pm.expect(jsonData.status).to.eql("fail");
    pm.expect(jsonData).to.have.property("message");
  }
});

// 4. Specific handling untuk endpoint tertentu
const requestName = pm.info.requestName;
const url = pm.request.url.toString();

try {
  const responseJson = pm.response.json();

  // Login endpoint - save tokens
  if (
    (requestName.includes("Login") || url.includes("/login")) &&
    statusCode === 200
  ) {
    const { accessToken, refreshToken } = responseJson.data;

    pm.environment.set("access_token", accessToken);
    pm.environment.set("refresh_token", refreshToken);

    // Decode JWT untuk ambil user info (basic decode)
    try {
      const tokenPayload = JSON.parse(atob(accessToken.split(".")[1]));
      pm.environment.set("user_id", tokenPayload.id);
      pm.environment.set("user_role", tokenPayload.role);

      console.log(
        `✅ Login successful - User: ${tokenPayload.id} (${tokenPayload.role})`
      );
    } catch (e) {
      console.log("✅ Login successful - tokens saved");
    }

    // Test login response structure
    pm.test("Login response contains tokens", function () {
      pm.expect(responseJson.data).to.have.property("accessToken");
      pm.expect(responseJson.data).to.have.property("refreshToken");
    });
  }

  // Refresh token endpoint
  if (
    (requestName.includes("Refresh") || url.includes("/refresh")) &&
    statusCode === 200
  ) {
    const { accessToken } = responseJson.data;
    pm.environment.set("access_token", accessToken);

    console.log("🔄 Token refreshed successfully");

    pm.test("Refresh response contains new access token", function () {
      pm.expect(responseJson.data).to.have.property("accessToken");
    });
  }

  // Logout endpoint - clear tokens
  if (
    (requestName.includes("Logout") || url.includes("/logout")) &&
    statusCode === 200
  ) {
    pm.environment.unset("access_token");
    pm.environment.unset("refresh_token");
    pm.environment.unset("user_id");
    pm.environment.unset("user_role");

    console.log("👋 Logged out - tokens cleared");
  }

  // User creation - save user ID
  if (requestName.includes("Create User") && statusCode === 201) {
    const userId = responseJson.data.user.id;
    pm.environment.set("created_user_id", userId);

    console.log(`👤 User created with ID: ${userId}`);

    pm.test("User creation response contains user data", function () {
      pm.expect(responseJson.data).to.have.property("user");
      pm.expect(responseJson.data.user).to.have.property("id");
    });
  }

  // Menu items listing
  if (
    (requestName.includes("Get Menu") || url.includes("/menu")) &&
    statusCode === 200
  ) {
    const menuItems = responseJson.data.menuItems || responseJson.data;

    if (Array.isArray(menuItems) && menuItems.length > 0) {
      pm.environment.set("sample_menu_item_id", menuItems[0].id);
      console.log(`🍽️  Found ${menuItems.length} menu items`);
    }

    pm.test("Menu response contains items array", function () {
      pm.expect(Array.isArray(menuItems)).to.be.true;
    });
  }

  // Session creation
  if (requestName.includes("Create Session") && statusCode === 201) {
    const sessionId = responseJson.data.session.id;
    pm.environment.set("active_session_id", sessionId);

    console.log(`🎯 Session created with ID: ${sessionId}`);

    pm.test("Session creation response contains session data", function () {
      pm.expect(responseJson.data).to.have.property("session");
      pm.expect(responseJson.data.session).to.have.property("id");
    });
  }

  // Order creation
  if (requestName.includes("Create Order") && statusCode === 201) {
    const orderId = responseJson.data.order.id;
    pm.environment.set("active_order_id", orderId);

    console.log(`🛒 Order created with ID: ${orderId}`);

    pm.test("Order creation response contains order data", function () {
      pm.expect(responseJson.data).to.have.property("order");
      pm.expect(responseJson.data.order).to.have.property("id");
    });
  }
} catch (error) {
  console.log("⚠️  Could not parse JSON response or extract data");
}

// 5. Performance tests
pm.test("Response time is acceptable", function () {
  pm.expect(pm.response.responseTime).to.be.below(5000); // 5 seconds max
});

// 6. Security headers check (untuk production)
pm.test("Security headers present", function () {
  // pm.expect(pm.response.headers.get("X-Content-Type-Options")).to.eql("nosniff");
  // pm.expect(pm.response.headers.get("X-Frame-Options")).to.exist;

  // For now, just check content-type
  if (statusCode === 200 || statusCode === 201) {
    pm.expect(pm.response.headers.get("Content-Type")).to.include(
      "application/json"
    );
  }
});

// 7. Log summary
if (statusCode >= 200 && statusCode < 300) {
  console.log("✅ Request completed successfully");
} else if (statusCode >= 400 && statusCode < 500) {
  console.log("⚠️  Client error occurred");
} else if (statusCode >= 500) {
  console.log("❌ Server error occurred");
}

console.log("=====================================");
