import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the Vite build output directory
app.use(express.static(path.join(__dirname, "dist")));

// For single page applications, route all requests to index.html
app.use((req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(PORT, () => {
  console.log(`\n🚀 Premium Portfolio Node Server is running!`);
  console.log(`🌍 Access the UI at: http://localhost:${PORT}\n`);
});
