const MAX_COUNT = 5;
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const MAX_TOTAL_BYTES = 10 * 1024 * 1024;

function startsWith(bytes, signature, offset = 0) {
  return signature.every((value, index) => bytes[offset + index] === value);
}

function detectType(bytes) {
  if (startsWith(bytes, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return { mediaType: "image/png", extension: "png" };
  if (startsWith(bytes, [0xff, 0xd8, 0xff])) return { mediaType: "image/jpeg", extension: "jpg" };
  if (startsWith(bytes, [0x47, 0x49, 0x46, 0x38, 0x37, 0x61]) || startsWith(bytes, [0x47, 0x49, 0x46, 0x38, 0x39, 0x61])) return { mediaType: "image/gif", extension: "gif" };
  if (startsWith(bytes, [0x52, 0x49, 0x46, 0x46]) && startsWith(bytes, [0x57, 0x45, 0x42, 0x50], 8)) return { mediaType: "image/webp", extension: "webp" };
  if (startsWith(bytes, [0x25, 0x50, 0x44, 0x46, 0x2d])) return { mediaType: "application/pdf", extension: "pdf" };

  if (!bytes.includes(0)) {
    try {
      new TextDecoder("utf-8", { fatal: true }).decode(bytes);
      return { mediaType: "text/plain", extension: "txt" };
    } catch {
      return null;
    }
  }
  return null;
}

function safeOriginalName(name) {
  const basename = String(name).split(/[\\/]/).pop() ?? "attachment";
  return basename.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 120) || "attachment";
}

function toHex(bytes) {
  return [...new Uint8Array(bytes)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

export async function validateAttachments(values) {
  const files = values.filter((value) => value instanceof File && value.size > 0);
  if (files.length > MAX_COUNT) return { error: `Attach no more than ${MAX_COUNT} files.` };
  if (files.some((file) => file.size > MAX_FILE_BYTES)) return { error: "Each attachment must be 5 MB or smaller." };
  if (files.reduce((total, file) => total + file.size, 0) > MAX_TOTAL_BYTES) return { error: "Attachments must total 10 MB or less." };

  const attachments = [];
  for (const file of files) {
    const buffer = await file.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    const detected = detectType(bytes);
    if (!detected) return { error: "Only PNG, JPEG, GIF, WebP, PDF, and plain-text files are supported." };
    const digest = await crypto.subtle.digest("SHA-256", buffer);
    attachments.push({
      buffer,
      size: file.size,
      originalName: safeOriginalName(file.name),
      mediaType: detected.mediaType,
      extension: detected.extension,
      sha256: toHex(digest),
      sha256Bytes: digest,
    });
  }
  return { attachments };
}
