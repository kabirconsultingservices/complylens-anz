import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sourcePath = join(root, "DEPLOY_ANDROID.md");
const outputPath = join(root, "ComplyLens-ANZ-Android-Deployment-Guide.pdf");

const pageWidth = 595.28;
const pageHeight = 841.89;
const margin = 50;
const contentWidth = pageWidth - margin * 2;
const bottomMargin = 58;

const styles = {
  title: { font: "F2", size: 21, lineHeight: 27, before: 0, after: 12 },
  h2: { font: "F2", size: 15, lineHeight: 20, before: 14, after: 7 },
  h3: { font: "F2", size: 12, lineHeight: 16, before: 10, after: 5 },
  body: { font: "F1", size: 10.5, lineHeight: 14, before: 0, after: 4 },
  list: { font: "F1", size: 10.2, lineHeight: 13.8, before: 0, after: 3 },
  code: { font: "F3", size: 8.7, lineHeight: 11.5, before: 2, after: 2 }
};

const markdown = sanitize(await readFile(sourcePath, "utf8"));
const blocks = parseMarkdown(markdown);
const pages = renderBlocks(blocks);
await writeFile(outputPath, buildPdf(pages));
console.log(outputPath);

function parseMarkdown(input) {
  const blocks = [];
  const lines = input.split(/\r?\n/);
  let inCode = false;
  let codeLines = [];

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (line.startsWith("```")) {
      if (inCode) {
        blocks.push({ type: "code", text: codeLines.join("\n") });
        codeLines = [];
        inCode = false;
      } else {
        inCode = true;
      }
      continue;
    }

    if (inCode) {
      codeLines.push(line);
      continue;
    }

    if (!line.trim()) {
      blocks.push({ type: "space" });
      continue;
    }

    if (line.startsWith("# ")) {
      blocks.push({ type: "title", text: cleanInline(line.slice(2)) });
    } else if (line.startsWith("## ")) {
      blocks.push({ type: "h2", text: cleanInline(line.slice(3)) });
    } else if (line.startsWith("### ")) {
      blocks.push({ type: "h3", text: cleanInline(line.slice(4)) });
    } else if (/^\d+\.\s+/.test(line)) {
      blocks.push({ type: "list", text: cleanInline(line) });
    } else if (/^-\s+/.test(line)) {
      blocks.push({ type: "list", text: cleanInline(line) });
    } else {
      blocks.push({ type: "body", text: cleanInline(line) });
    }
  }

  if (codeLines.length) blocks.push({ type: "code", text: codeLines.join("\n") });
  return blocks;
}

function renderBlocks(blocks) {
  const pages = [[]];
  let y = pageHeight - margin;

  const addPage = () => {
    pages.push([]);
    y = pageHeight - margin;
  };

  const drawLine = (text, style, x = margin) => {
    if (y < bottomMargin + style.lineHeight) addPage();
    pages[pages.length - 1].push(textCommand(text, x, y, style));
    y -= style.lineHeight;
  };

  for (const block of blocks) {
    if (block.type === "space") {
      y -= 4;
      continue;
    }

    const style = styles[block.type] || styles.body;
    y -= style.before;

    if (block.type === "code") {
      for (const codeLine of block.text.split("\n")) {
        const wrapped = wrapText(codeLine || " ", style, contentWidth);
        for (const part of wrapped) drawLine(part, style);
      }
      y -= style.after;
      continue;
    }

    const indent = block.type === "list" ? 10 : 0;
    const wrapped = wrapText(block.text, style, contentWidth - indent);
    wrapped.forEach((part, index) => {
      const prefix = block.type === "list" && index > 0 ? "  " : "";
      drawLine(prefix + part, style, margin + indent);
    });
    y -= style.after;
  }

  return pages.map((page, index) => {
    const footer = textCommand(`ComplyLens ANZ deployment guide - Page ${index + 1} of ${pages.length}`, margin, 32, {
      font: "F1",
      size: 8.5,
      lineHeight: 10
    });
    return [...page, footer].join("\n");
  });
}

function wrapText(text, style, width) {
  const avg = style.font === "F3" ? style.size * 0.6 : style.size * 0.52;
  const maxChars = Math.max(24, Math.floor(width / avg));
  const words = String(text).split(/\s+/);
  const lines = [];
  let current = "";

  for (const word of words) {
    if (word.length > maxChars) {
      if (current) lines.push(current);
      for (let i = 0; i < word.length; i += maxChars) lines.push(word.slice(i, i + maxChars));
      current = "";
    } else if (!current) {
      current = word;
    } else if ((current + " " + word).length <= maxChars) {
      current += " " + word;
    } else {
      lines.push(current);
      current = word;
    }
  }

  if (current) lines.push(current);
  return lines.length ? lines : [""];
}

function buildPdf(pageStreams) {
  const objects = [];
  objects[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";
  objects[4] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>";
  objects[5] = "<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>";

  const pageIds = [];
  let nextId = 6;

  for (const stream of pageStreams) {
    const pageId = nextId++;
    const streamId = nextId++;
    pageIds.push(pageId);
    objects[pageId] =
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> /Contents ${streamId} 0 R >>`;
    objects[streamId] = `<< /Length ${Buffer.byteLength(stream, "latin1")} >>\nstream\n${stream}\nendstream`;
  }

  objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objects[2] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;

  let pdf = "%PDF-1.4\n";
  const offsets = [0];

  for (let id = 1; id < objects.length; id += 1) {
    offsets[id] = Buffer.byteLength(pdf, "latin1");
    pdf += `${id} 0 obj\n${objects[id]}\nendobj\n`;
  }

  const xrefOffset = Buffer.byteLength(pdf, "latin1");
  pdf += `xref\n0 ${objects.length}\n`;
  pdf += "0000000000 65535 f \n";
  for (let id = 1; id < objects.length; id += 1) {
    pdf += `${String(offsets[id]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return Buffer.from(pdf, "latin1");
}

function textCommand(text, x, y, style) {
  return `BT /${style.font} ${style.size} Tf ${x.toFixed(2)} ${y.toFixed(2)} Td (${escapePdf(text)}) Tj ET`;
}

function cleanInline(value) {
  return value
    .replace(/\*\*/g, "")
    .replace(/`([^`]+)`/g, "$1")
    .trim();
}

function escapePdf(value) {
  return String(value).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function sanitize(value) {
  return value
    .replace(/\u2018|\u2019/g, "'")
    .replace(/\u201C|\u201D/g, '"')
    .replace(/\u2013|\u2014/g, "-")
    .replace(/\u00A0/g, " ")
    .replace(/[^\x09\x0A\x0D\x20-\x7E]/g, "");
}
