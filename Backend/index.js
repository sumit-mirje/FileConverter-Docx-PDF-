const express = require("express");
const multer = require("multer");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const { convertDocxToPdf } = require("docx-pdf-converter");

const app = express();

// Enable CORS so your front end can call the API
app.use(cors());

// Middleware to parse JSON etc (if needed)
app.use(express.json());
// (Also if you accept URL‑encoded body: app.use(express.urlencoded({ extended: true })) )

// Setup multer to store uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads");
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  },
});
const upload = multer({ storage });

app.get("/", (req, res) => {
  res.send("Word to PDF Converter");
});

app.post("/convertfile", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {      
      return res.status(400).json({ message: "No file uploaded" });
    }

    const inputPath = req.file.path;
    const originalName = req.file.originalname;

    // Read file into buffer
    const docxBuffer = fs.readFileSync(inputPath);

    // Convert to PDF
    const result = await convertDocxToPdf(docxBuffer, originalName, {
      returnType: "file",
      outputDir: path.join(__dirname, "files"),
    });

    const outputPath = result.filename; // path to the generated PDF

    // Send file to client
    res.download(outputPath, (err) => {
      if (err) {
        console.error("Error sending PDF file:", err);
        // Maybe respond with error or cleanup
      }
    });
  } catch (error) {
    console.error("Conversion failed:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

const PORT = 4050;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
