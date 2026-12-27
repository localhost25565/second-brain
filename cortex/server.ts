// Reads the notes in cells and serves the graph page. Run from the main folder: bun start
import { Glob } from "bun";
import { basename, join, resolve, sep } from "node:path";

const cells = join(import.meta.dir, "..", "cells");
const notesFolder = join(cells, "notes");
const linkPattern = /\[\[([^\]|#]+)[^\]]*\]\](?::[ \t]*(.+))?/g;

function parse(path: string, text: string) {
  text = text.replace(/\r\n/g, "\n");
  const head = text.match(/^---\n([\s\S]*?)\n---\n?/);
  const info: Record<string, string> = {};
  for (const line of head?.[1].split("\n") ?? []) {
    const at = line.indexOf(":");
    if (at > 0) info[line.slice(0, at).trim()] = line.slice(at + 1).trim().replace(/^(["'])(.*)\1$/, "$2");
  }
  const body = head ? text.slice(head[0].length) : text;
  const id = basename(path, ".md");

  // Links inside code are examples, so skip them
  const prose = body.replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, (code) => (code.includes("[[") ? "" : code));
  const links = new Map<string, string>();
  for (const [, name, why] of prose.matchAll(linkPattern)) {
    const to = name.trim();
    if (to !== id && !links.get(to)) links.set(to, why?.trim() ?? "");
  }

  return {
    id,
    path: `notes/${path}`, // from the cells folder, so image links resolve
    topic: path.includes("/") ? path.split("/")[0] : "other",
    subfolders: path.split("/").slice(1, -1), // folders between the topic and the note
    title: info.title || id,
    summary: info.summary || "",
    lastEdited: info["last-edited"] || "",
    tags: (info.tags ?? "").replace(/[\[\]]/g, "").split(",").map((t) => t.trim()).filter(Boolean),
    // The page lists these links itself
    body: body.replace(/\n## Connected to\n[\s\S]*?(?=\n## |$)/, "").trim(),
    links: [...links].map(([to, why]) => ({ to, why })),
  };
}

async function readNotes() {
  const notes = [];
  for await (const found of new Glob("**/*.md").scan(notesFolder)) {
    const path = found.replaceAll("\\", "/");
    if (basename(path) === "index.md") continue;
    notes.push(parse(path, await Bun.file(join(notesFolder, path)).text()));
  }
  return notes.sort((a, b) => a.id.localeCompare(b.id));
}

// Images only, and only from inside the cells folder
async function readImage(pathname: string) {
  let path;
  try { path = resolve(cells, decodeURIComponent(pathname.slice("/files/".length))); } catch { return null; }
  if (!path.startsWith(cells + sep) || !/\.(png|jpe?g|gif|webp|avif|svg)$/i.test(path)) return null;
  const file = Bun.file(path);
  return (await file.exists()) ? new Response(file, { headers: { "Content-Security-Policy": "sandbox" } }) : null;
}

// The page can only load its own files, images and Mermaid, and can't send notes anywhere
const pageRules = [
  "default-src 'none'",
  "script-src 'unsafe-inline' https://cdn.jsdelivr.net/npm/mermaid@13.0.0/",
  "style-src 'unsafe-inline'",
  "img-src 'self' data: https:",
  "font-src data:",
  "connect-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join("; ");

const server = Bun.serve({
  hostname: "127.0.0.1", // only this computer can open it
  port: Number(process.env.PORT ?? 4321),
  async fetch(request) {
    const { pathname, hostname } = new URL(request.url);
    // Stops other websites from reading the notes through this server
    if (hostname !== "localhost" && hostname !== "127.0.0.1") return new Response("Not allowed", { status: 403 });
    if (pathname === "/") return new Response(Bun.file(join(import.meta.dir, "index.html")), { headers: { "Content-Security-Policy": pageRules, "Referrer-Policy": "no-referrer" } });
    if (pathname === "/notes") return Response.json(await readNotes());
    if (pathname.startsWith("/files/")) return (await readImage(pathname)) ?? new Response("Not found", { status: 404 });
    return new Response("Not found", { status: 404 });
  },
});

console.log(`Second brain: http://localhost:${server.port}`);
