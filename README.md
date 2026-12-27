# Second brain

My notes and learnings as plain markdown files. I can read them, and so can any AI.

```
README.md     this file, for me
AGENTS.md     how an AI should use and add notes
package.json  the start command for the viewer
ui/           the graph viewer
vault/        the notes
  index.md    one line per note
  images/     pictures used in notes
  sandbox/    raw notes, not sorted yet
  game-dev/   one folder per topic, with subfolders if needed
```

## See the graph

Install [Bun](https://bun.sh), then run this from the main folder:

```
bun start
```

Open http://localhost:4321. Click a dot to read the note. Refresh the page after changing a note.

Notes can have images and [Mermaid](https://mermaid.js.org) diagrams. Images go in `vault/images/`. Diagrams need an internet connection to show in the viewer.

## Use it with an AI

When working on another project, tell the AI where this folder is:

> Read AGENTS.md in my second-brain folder, then follow my notes while you work on this.

To save something new, open the AI in this folder and say:

> Read AGENTS.md, then save this as a note: ...

## Add a note by hand

Drop a markdown file in `vault/sandbox/`. It doesn't need any special format. Sort it later, or ask an AI to.
