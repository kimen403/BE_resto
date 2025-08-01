const newman = require("newman");

async function runPostmanCollection() {
  console.log("🚀 Running WL-Menu API Collection Tests...\n");

  try {
    const collectionResults = await new Promise((resolve, reject) => {
      newman.run(
        {
          collection: "./postman/wl-menu-api-final.postman_collection.json",
          environment: "./postman/wl-menu-development.postman_environment.json",
          reporters: ["cli", "json"],
          reporter: {
            json: {
              export: "./postman/test-results.json",
            },
          },
          insecure: true,
          timeout: 30000,
          delayRequest: 500, // Add delay between requests
          verbose: true,
        },
        (err, summary) => {
          if (err) {
            reject(err);
          } else {
            resolve(summary);
          }
        }
      );
    });

    console.log("\n📊 Collection Run Summary:");
    console.log(
      `Total Requests: ${collectionResults.run.stats.requests.total}`
    );
    console.log(
      `Passed: ${
        collectionResults.run.stats.requests.total -
        collectionResults.run.failures.length
      }`
    );
    console.log(`Failed: ${collectionResults.run.failures.length}`);
    console.log(
      `Total Assertions: ${collectionResults.run.stats.assertions.total}`
    );
    console.log(
      `Passed Assertions: ${
        collectionResults.run.stats.assertions.total -
        collectionResults.run.stats.assertions.failed
      }`
    );
    console.log(
      `Failed Assertions: ${collectionResults.run.stats.assertions.failed}`
    );

    if (collectionResults.run.failures.length > 0) {
      console.log("\n❌ Failures:");
      collectionResults.run.failures.forEach((failure, index) => {
        console.log(`${index + 1}. ${failure.source.name}`);
        console.log(`   Error: ${failure.error.message}`);
        if (failure.error.test) {
          console.log(`   Test: ${failure.error.test}`);
        }
      });
    } else {
      console.log("\n✅ All tests passed!");
    }
  } catch (error) {
    console.error("❌ Error running collection:", error.message);
    process.exit(1);
  }
}

// Check if server is running
async function checkServer() {
  const http = require("http");

  return new Promise((resolve) => {
    const req = http.get("http://localhost:5000", (res) => {
      resolve(true);
    });

    req.on("error", () => {
      resolve(false);
    });

    req.setTimeout(5000, () => {
      req.destroy();
      resolve(false);
    });
  });
}

async function main() {
  console.log("🔍 Checking if server is running on port 5000...");

  const serverRunning = await checkServer();

  if (!serverRunning) {
    console.log("❌ Server is not running on port 5000");
    console.log("💡 Please start the server first with: npm start");
    process.exit(1);
  }

  console.log("✅ Server is running");

  await runPostmanCollection();
}

if (require.main === module) {
  main();
}

module.exports = { runPostmanCollection, checkServer };
