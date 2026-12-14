import { execFile } from "node:child_process";
import { copyFile, mkdtemp, readFile, rm } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

const chrome = process.env.CHROME_PATH || ({
  win32: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  darwin: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
})[process.platform] || "google-chrome";
const html = await readFile("out/resume.html");
const filename = "Galen-Centrino-Resume.pdf";
const temp = await mkdtemp(join(tmpdir(), "centrinos-resume-"));

// Serve the static document with its own styles and typefaces, without running the desktop.
const server = createServer(async (req, res) => {
  if (req.url === "/resume") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Content-Security-Policy": "script-src 'none'" });
    return res.end(html);
  }
  if (/^\/_next\/static\/(css|media)\/[\w.-]+\.(css|woff2)$/.test(req.url)) {
    const data = await readFile("out" + req.url).catch(() => null);
    if (data) {
      res.setHeader("Content-Type", req.url.endsWith(".css") ? "text/css" : "font/woff2");
      return res.end(data);
    }
  }
  res.writeHead(404).end();
});

try {
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const pdf = join(temp, filename);
  await promisify(execFile)(chrome, [
    "--headless", "--no-first-run", "--disable-background-networking",
    "--user-data-dir=" + join(temp, "profile"), "--no-pdf-header-footer",
    "--print-to-pdf=" + pdf, "http://127.0.0.1:" + server.address().port + "/resume",
  ], { windowsHide: true, timeout: 30000 });
  const bytes = await readFile(pdf);
  if (!bytes.toString("ascii", 0, 5).startsWith("%PDF-")) throw new Error("Chrome did not export a PDF");
  await copyFile(pdf, join("public", filename));
  await copyFile(pdf, join("out", filename));
  console.log("Updated " + filename);
} finally {
  server.close();
  await rm(temp, { recursive: true, force: true, maxRetries: 3 });
}
