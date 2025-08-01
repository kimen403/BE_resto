#!/usr/bin/env node

const { spawn } = require("child_process");
const path = require("path");

class TDDRunner {
  constructor() {
    this.testPattern = process.argv[2] || "tests/Domains tests/use-cases";
    this.isWatching = process.argv.includes("--watch");
  }

  start() {
    console.log("🧪 TDD Runner Started");
    console.log("=====================");
    console.log(`Pattern: ${this.testPattern}`);
    console.log(`Watch Mode: ${this.isWatching}`);
    console.log("");
    console.log("TDD Cycle:");
    console.log("🔴 RED   - Write failing test");
    console.log("🟢 GREEN - Write minimal code to pass");
    console.log("🔵 REFACTOR - Improve code quality");
    console.log("");

    const args = [
      "jest",
      this.testPattern,
      "--runInBand",
      "--verbose",
      "--colors",
    ];

    if (this.isWatching) {
      args.push("--watch");
      console.log("👀 Watching for changes...\n");
    }

    const process = spawn("npx", args, {
      stdio: "inherit",
      shell: true,
    });

    process.on("close", (code) => {
      console.log(`\nTDD Runner exited with code ${code}`);
    });

    process.on("error", (error) => {
      console.error(`TDD Runner error: ${error.message}`);
    });
  }
}

const runner = new TDDRunner();
runner.start();
