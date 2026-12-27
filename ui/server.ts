// Reads the vault and serves the graph page. Run from the main folder: bun ui/server.ts
import { Glob } from "bun";
import { basename, join } from "node:path";

const vault = join(import.meta.dir, "..", "vault");
const linkPattern = /\[\[([^\]|#]+)[^\]]*\]\](?::[ \t]*(.+))?/g;

function parse(path: string, text: string) {
  text = text.replace(/\r\n/g, "\n");
  const head = text.match(/^---\n([\s\S]*?)\n---\n?/);
  const info: Record<string, string> = {};
  for (const line of head?.[1].split("\n") ?? []) {
    const at = line.indexOf(":");
    if (at > 0) info[line.slice(0, at).trim()] = line.slice(at + 1).trim();
  }
  const body = head ? text.slice(head[0].length) : text;
  const id = basename(path, ".md");

  // Links inside code are examples, so skip them
  const prose = body.replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
  const links = new Map<string, string>();
  for (const [, name, why] of prose.matchAll(linkPattern)) {
    const to = name.trim();
    if (to !== id && !links.get(to)) links.set(to, why?.trim() ?? "");
  }

  return {
    id,
    topic: path.includes("/") ? path.split("/")[0] : "other",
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
  for await (const found of new Glob("**/*.md").scan(vault)) {
    const path = found.replaceAll("\\", "/");
    if (basename(path) === "index.md") continue;
    notes.push(parse(path, await Bun.file(join(vault, path)).text()));
  }
  return notes.sort((a, b) => a.id.localeCompare(b.id));
}

const server = Bun.serve({
  hostname: "127.0.0.1", // only this computer can open it
  port: Number(process.env.PORT ?? 4321),
  async fetch(request) {
    const { pathname } = new URL(request.url);
    if (pathname === "/") return new Response(Bun.file(join(import.meta.dir, "index.html")));
    if (pathname === "/notes") return Response.json(await readNotes());
    return new Response("Not found", { status: 404 });
  },
});

console.log(`Second brain: http://localhost:${server.port}`);
