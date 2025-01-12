const express = require("express");
const puppeteer = require("puppeteer");
const cors = require("cors");
const { bucket } = require("./admin.cjs");
const app = express();
const logger = require("firebase-functions/logger");
const { onRequest } = require("firebase-functions/v2/https");
const { join } = require("path");

// Middleware to parse JSON requests
app.use(express.json());

const allowedOrigins = ["http://localhost:3000", "https://jobkitt.com"];

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (like mobile apps or Postman)
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      } else {
        return callback(new Error("Not allowed by CORS"));
      }
    },
  })
);

// Preflight OPTIONS request handler
app.options("*", cors({
  origin: allowedOrigins,
}));


// Define the /generate-pdf endpoint
app.post("/generate-pdf", async (req, res) => {
  try {
    const { htmlContent } = req.body;

    if (!htmlContent) {
      return res.status(400).json({ error: "HTML content is required" });
    }

    const browser = await puppeteer.launch({
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
      headless: true,
    });

    const page = await browser.newPage();
    await page.setContent(htmlContent, { waitUntil: "networkidle0" });

    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
    });

    await browser.close();

    // Generate a unique filename
    const fileName = `tmp/resume.pdf`;

    // Upload the buffer to Firebase Storage
    const file = bucket.file(fileName);
    await file.save(pdfBuffer, {
      metadata: {
        contentType: "application/pdf",
      },
    });

    
    res.status(200).json({ filePath: fileName });
  } catch (error) {
    logger.error("Error generating PDF", error);
    res.status(500).json({ error: "Internal server error" });
  }
});


exports.api = onRequest(app);