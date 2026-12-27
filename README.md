# Second brain

My notes and learnings as plain markdown files. I can read them, and so can any AI.

```
README.md     this file, for me
AGENTS.md     how an AI should use and add notes
package.json  the start command for the viewer
cortex/       the graph viewer, the part that sees
cells/        everything I save, like brain cells
  index.md    one line per note
  assets/     pictures used in notes
  notes/      one folder per topic, with subfolders if needed
    sandbox/  raw notes, not sorted yet
```

## See the graph

Install [Bun](https://bun.sh), then run this from the main folder:

```
bun start
```

Open http://localhost:4321. Click a dot to read the note. Refresh the page after changing a note.

Notes can have images and [Mermaid](https://mermaid.js.org) diagrams. Images go in `cells/assets/`. Diagrams need an internet connection to show in the viewer.

## Use it with an AI

When working on another project, tell the AI where this folder is:

> Read AGENTS.md in my second-brain folder, then follow my notes while you work on this.

To save something new, open the AI in this folder and say:

> Read AGENTS.md, then save this as a note: ...

## Add a note by hand

Drop a markdown file in `cells/notes/sandbox/`. It doesn't need any special format. Sort it later, or ask an AI to.
