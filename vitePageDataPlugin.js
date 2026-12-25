import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { Buffer } from "node:buffer";
import { resolve } from "node:path";

const dataFiles = {
  hero: { path: "src/data/hero.js", name: "hero" },
  universeModes: { path: "src/data/universeModes.js", name: "universeModes" },
  eventStats: { path: "src/data/eventStats.js", name: "eventStats" },
  projects: { path: "src/data/projects.js", name: "projects" },
  journey: { path: "src/data/journey.js", name: "journey" },
  abilities: { path: "src/data/abilities.js", name: "abilities" },
  experienceMap: { path: "src/data/experienceMap.js", name: "experienceMap" },
  leadershipData: { path: "src/data/leadershipData.js", name: "leadershipData" },
  leaderData: { path: "src/data/leaderData.js", name: "leaderData" },
  memories: { path: "src/data/memories.js", name: "memories" },
  vision: { path: "src/data/vision.js", name: "vision" },
  contact: { path: "src/data/contact.js", name: "contact" },
};

const imageTypes = {
  "image/gif": {
    extension: "gif",
    signature: (data) =>
      ["GIF87a", "GIF89a"].includes(data.subarray(0, 6).toString("ascii")),
  },
  "image/jpeg": {
    extension: "jpg",
    signature: (data) => data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff,
  },
  "image/png": {
    extension: "png",
    signature: (data) =>
      data
        .subarray(0, 8)
        .equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
  },
  "image/webp": {
    extension: "webp",
    signature: (data) =>
      data.subarray(0, 4).toString("ascii") === "RIFF" &&
      data.subarray(8, 12).toString("ascii") === "WEBP",
  },
};

const respond = (response, status, body) => {
  response.writeHead(status, { "Content-Type": "application/json" });
  response.end(JSON.stringify(body));
};

const readJson = (request, limit) =>
  new Promise((resolveBody, rejectBody) => {
    const chunks = [];
    let size = 0;

    request.on("data", (chunk) => {
      size += chunk.length;
      if (size > limit) {
        const error = new Error("The request is too large.");
        error.statusCode = 413;
        rejectBody(error);
        request.destroy();
        return;
      }
      chunks.push(chunk);
    });
    request.on("error", rejectBody);
    request.on("end", () => {
      try {
        resolveBody(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        const error = new Error("The request body must be valid JSON.");
        error.statusCode = 400;
        rejectBody(error);
      }
    });
  });

const isLocalOrigin = (request) => {
  const protocol = request.socket.encrypted ? "https:" : "http:";

  try {
    const hostname = new URL(`${protocol}//${request.headers.host}`).hostname;
    return (
      ["localhost", "127.0.0.1", "[::1]", "::1"].includes(hostname) &&
      request.headers.origin === `${protocol}//${request.headers.host}`
    );
  } catch {
    return false;
  }
};

const isContentValue = (value, depth = 0) => {
  if (depth > 20) return false;
  if (value === null || typeof value === "boolean") return true;
  if (typeof value === "string") return value.length <= 10000;
  if (typeof value === "number") return Number.isFinite(value);
  if (Array.isArray(value)) {
    return value.length <= 500 && value.every((item) => isContentValue(item, depth + 1));
  }
  if (typeof value === "object") {
    return Object.entries(value).every(
      ([key, item]) =>
        !["__proto__", "prototype", "constructor"].includes(key) &&
        key.length <= 200 &&
        isContentValue(item, depth + 1),
    );
  }
  return false;
};

const pageDataPlugin = () => ({
  name: "save-page-data-to-source",
  configureServer(server) {
    server.middlewares.use((request, response, next) => {
      const endpoint = request.url?.split("?")[0];
      if (!["/__page-data/save", "/__assets/upload"].includes(endpoint)) {
        next();
        return;
      }

      if (!isLocalOrigin(request)) {
        respond(response, 403, {
          error: "This operation is available only from the local development site.",
        });
        return;
      }
      if (request.method !== "POST") {
        respond(response, 405, { error: "Use POST for this operation." });
        return;
      }
      if (!request.headers["content-type"]?.startsWith("application/json")) {
        respond(response, 415, { error: "Send the request as JSON." });
        return;
      }

      const save = async () => {
        try {
          const payload = await readJson(request, 8 * 1024 * 1024);
          if (endpoint === "/__page-data/save") {
            const target =
              typeof payload?.sectionId === "string" &&
              Object.prototype.hasOwnProperty.call(dataFiles, payload.sectionId)
                ? dataFiles[payload.sectionId]
                : null;
            if (!target || !isContentValue(payload.data)) {
              respond(response, 400, { error: "The page data is invalid." });
              return;
            }

            const source = `const ${target.name} = ${JSON.stringify(payload.data, null, 2)};\n\nexport default ${target.name};\n`;
            await writeFile(
              resolve(server.config.root, ...target.path.split("/")),
              source,
              "utf8",
            );
            respond(response, 200, {
              message: `Page data saved to ${target.path}.`,
            });
            return;
          }

          const imageType =
            payload &&
            typeof payload === "object" &&
            Object.prototype.hasOwnProperty.call(imageTypes, payload.type)
              ? imageTypes[payload.type]
              : null;
          if (
            !imageType ||
            typeof payload.name !== "string" ||
            payload.name.length > 255 ||
            typeof payload.data !== "string" ||
            payload.data.length > 7 * 1024 * 1024 ||
            !/^[a-zA-Z0-9+/]*={0,2}$/.test(payload.data)
          ) {
            respond(response, 400, { error: "Choose a PNG, JPEG, WebP, or GIF image." });
            return;
          }

          const image = Buffer.from(payload.data, "base64");
          if (
            image.length === 0 ||
            image.length > 5 * 1024 * 1024 ||
            !imageType.signature(image)
          ) {
            respond(response, 400, { error: "The image is invalid or larger than 5 MB." });
            return;
          }

          const filename = `content-${randomUUID()}.${imageType.extension}`;
          const imageDirectory = resolve(server.config.root, "public", "assets", "images");
          await mkdir(imageDirectory, { recursive: true });
          await writeFile(resolve(imageDirectory, filename), image, { flag: "wx" });
          respond(response, 201, { path: `/assets/images/${filename}` });
        } catch (error) {
          if (error.statusCode) {
            respond(response, error.statusCode, { error: error.message });
            return;
          }
          server.config.logger.error(`Page data operation failed: ${error.message}`);
          respond(response, 500, { error: "The page data operation failed." });
        }
      };

      void save();
    });
  },
});

export default pageDataPlugin;
