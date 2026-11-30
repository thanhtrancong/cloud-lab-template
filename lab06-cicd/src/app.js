"use strict";

const path = require("path");
const express = require("express");

const app = express();
const startedAt = Date.now();

app.disable("x-powered-by");

// Serve static assets (including /lab07-proof.css) with 1-hour public cache for Cloudflare Edge
app.use(express.static(path.join(__dirname, "../public"), { maxAge: "1h" }));

// Root endpoint (ensures HTTP 200 for Lab 07 root domain checks and monitoring)
app.get("/", (req, res) => {
  res.status(200).json({
    service: "vlsc-cloud-api",
    status: "ok",
    commit: process.env.GIT_SHA || "unknown"
  });
});

// Liveness probe (Lab 06)
app.get("/healthz", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// Deployment verification endpoint (Lab 06)
app.get("/api/status", (req, res) => {
  res.status(200).json({
    service: "vlsc-cicd-lab06",
    status: "ok",
    commit: process.env.GIT_SHA || "unknown",
    uptimeSeconds: Math.floor((Date.now() - startedAt) / 1000)
  });
});

module.exports = app;