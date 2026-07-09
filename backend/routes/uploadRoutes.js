const express = require("express");
const multer = require("multer");
const Papa = require("papaparse");

const { extractCRMData } = require("../services/geminiService");

const router = express.Router();

const storage = multer.memoryStorage();

const upload = multer({
  storage: storage,
});

router.post("/", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const csvText = req.file.buffer.toString("utf8");

    const parsed = Papa.parse(csvText, {
      header: true,
      skipEmptyLines: true,
    });

    const crmData = await extractCRMData(parsed.data);

    console.log("========== GEMINI RESPONSE ==========");
    console.log(crmData);
    console.log("=====================================");

    res.json({
      success: true,
      message: "CSV processed successfully",
      data: crmData,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;