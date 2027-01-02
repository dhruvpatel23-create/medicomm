import { HttpError } from "../../security.mjs";

/**
 * Mobile App API: Detect image MIME type from magic bytes and convert to data URL.
 */
export function bufferToImageDataUrl(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
    throw new HttpError(400, "Uploaded image file is empty.");
  }
  if (buffer.length > 5 * 1024 * 1024) {
    throw new HttpError(400, "Profile image must not exceed 5 MB.");
  }

  let mime = null;
  if (buffer.subarray(0, 8).equals(Buffer.from("89504e470d0a1a0a", "hex"))) {
    mime = "image/png";
  } else if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    mime = "image/jpeg";
  } else if (buffer.subarray(0, 4).toString("ascii") === "RIFF" && buffer.subarray(8, 12).toString("ascii") === "WEBP") {
    mime = "image/webp";
  } else if (/^GIF8[79]a/.test(buffer.subarray(0, 6).toString("ascii"))) {
    mime = "image/gif";
  }

  if (!mime) {
    throw new HttpError(400, "Send a valid PNG, JPEG, WebP, or GIF image.");
  }
  return `data:${mime};base64,${buffer.toString("base64")}`;
}

function readRawBody(request, maxBytes) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    let settled = false;

    const fail = (err) => {
      if (settled) return;
      settled = true;
      reject(err);
    };

    request.on("data", (chunk) => {
      if (settled) return;
      total += chunk.length;
      if (total > maxBytes) {
        request.destroy();
        fail(new HttpError(413, "Uploaded payload exceeds size limit."));
        return;
      }
      chunks.push(chunk);
    });
    request.on("end", () => {
      if (settled) return;
      settled = true;
      resolve(Buffer.concat(chunks, total));
    });
    request.on("error", (err) => fail(err));
  });
}

/**
 * Mobile App API: Zero-dependency multipart/form-data parser.
 */
export async function parseMultipartFormData(request, maxBytes = 8 * 1024 * 1024) {
  const contentType = String(request.headers?.["content-type"] ?? "");
  const boundaryMatch = contentType.match(/boundary=(?:"([^"]+)"|([^;\s]+))/i);
  if (!boundaryMatch) {
    throw new HttpError(400, "Invalid multipart/form-data boundary.");
  }
  const boundary = boundaryMatch[1] ?? boundaryMatch[2];
  const boundaryBuf = Buffer.from(`--${boundary}`);
  const raw = await readRawBody(request, maxBytes);

  const fields = Object.create(null);
  const files = [];

  let pos = raw.indexOf(boundaryBuf);
  while (pos !== -1) {
    const start = pos + boundaryBuf.length;
    if (raw.subarray(start, start + 2).toString("ascii") === "--") break;
    const partStart = raw.subarray(start, start + 2).toString("ascii") === "\r\n" ? start + 2 : start;
    const nextPos = raw.indexOf(boundaryBuf, partStart);
    if (nextPos === -1) break;

    let partEnd = nextPos;
    if (raw.subarray(partEnd - 2, partEnd).toString("ascii") === "\r\n") {
      partEnd -= 2;
    }

    const part = raw.subarray(partStart, partEnd);
    const headerEnd = part.indexOf("\r\n\r\n");
    if (headerEnd !== -1) {
      const headerStr = part.subarray(0, headerEnd).toString("utf8");
      const body = part.subarray(headerEnd + 4);
      const nameMatch = headerStr.match(/name="([^"]+)"/i);
      const fileMatch = headerStr.match(/filename="([^"]*)"/i);
      const mimeMatch = headerStr.match(/content-type:\s*([^\r\n;]+)/i);

      if (nameMatch) {
        const fieldName = nameMatch[1];
        if (fileMatch && fileMatch[1]) {
          if (files.length >= 10) throw new HttpError(400, "Too many uploaded files.");
          files.push({
            fieldName,
            filename: fileMatch[1],
            mimeType: mimeMatch ? mimeMatch[1].trim().toLowerCase() : "application/octet-stream",
            buffer: body,
          });
        } else if (Object.keys(fields).length < 50) {
          fields[fieldName] = body.toString("utf8");
        }
      }
    }
    pos = nextPos;
  }

  return { fields, files };
}
