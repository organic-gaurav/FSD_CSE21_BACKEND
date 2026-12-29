/**
 * Experiment 6: Express.js server that serves separate HTML files for /, /about, and /contact
 * using Node.js's built-in fs module.
 */
const express = require("express");
const fs = require("fs/promises");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3006;
const viewsDir = path.join(__dirname, "views");

async function serveHtmlFile(res, fileName, statusCode = 200) {
  const filePath = path.join(viewsDir, fileName);
  try {
    const html = await fs.readFile(filePath, "utf8");
    res.status(statusCode).type("text/html").send(html);
  } catch (err) {
    console.error(`Failed to read HTML file "${fileName}":`, err.message);
    res.status(500).type("text/plain").send("Internal Server Error");
  }
}

app.get("/", (req, res) => serveHtmlFile(res, "index.html"));
app.get("/about", (req, res) => serveHtmlFile(res, "about.html"));
app.get("/contact", (req, res) => serveHtmlFile(res, "contact.html"));

app.use((req, res) => serveHtmlFile(res, "404.html", 404));

app.listen(PORT, () => {
  console.log(`Experiment 6 Express HTML server running at http://localhost:${PORT}`);
});
