const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

const SITES_DIR = path.join(__dirname, "sites");
const PUBLIC_DIR = path.join(__dirname, "public");

if (!fs.existsSync(SITES_DIR)) {
  fs.mkdirSync(SITES_DIR, { recursive: true });
}

app.use(express.static(PUBLIC_DIR));
app.use("/sites", express.static(SITES_DIR));

const sanitizeSiteName = (value) => value.replace(/[^a-zA-Z0-9_-]/g, "");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const rawName = String(req.body.siteName || "").trim();
    const safeName = sanitizeSiteName(rawName);

    if (!safeName) {
      return cb(new Error("Invalid site name"));
    }

    const sitePath = path.join(SITES_DIR, safeName);
    fs.mkdirSync(sitePath, { recursive: true });
    cb(null, sitePath);
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 },
});

app.post("/upload", upload.array("files"), (req, res) => {
  const rawName = String(req.body.siteName || "").trim();
  const safeName = sanitizeSiteName(rawName);

  if (!safeName) {
    return res.status(400).json({ error: "Invalid site name" });
  }

  const url = `${req.protocol}://${req.get("host")}/sites/${safeName}/`;
  return res.json({ url });
});

app.use((err, req, res, next) => {
  if (!err) {
    return next();
  }
  return res.status(400).json({ error: err.message || "Upload failed" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
