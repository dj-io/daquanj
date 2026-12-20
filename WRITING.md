# Writing

Essays at `/writing` are plain Markdown, one folder per essay, read by
`src/writing/catalog/writingCatalog.ts`. In dev, every edit shows on the next
request.

## Add an essay

1. List it in `src/writing/catalog/writingNav.ts` under its topic, with its
   date. Add `draft: true` to keep it out of production builds, and
   `cover: { src, alt }` (an image in `public/images/writing/`) to show it on
   its card, atop the essay and in link previews. Add `inArticle: false` to
   the cover to keep it to the card and link previews. Add
   `headings: 'numbered'` to number its `##` sections, on the page and in the
   "On this page" rail. End a heading with Pandoc's `{-}` to leave it
   unnumbered, as for a conclusion: `## How the best start {-}`.
2. Write `src/writing/<Topic>/<Essay>/<essay>.md`. For `my-essay` under Notes
   that's `Notes/MyEssay/myEssay.md`.
3. Add `MyEssay.tsx` beside it: `<MarkdownPage slug='my-essay' />`.
4. Register it in `src/writing/catalog/writingPages.ts`.

## What an essay's Markdown holds

- `# Title` first, then one paragraph: the lead, which is also the description
  on cards, feeds and search results.
- `##` and `###` sections, listed in the "On this page" rail. An essay with
  no `##` is navigated by its pull quotes instead.
- Paragraphs, lists (one level), tables, code fences, `figure` fences and
  `---` rules.
- `> A quote` is a pull quote; `> [!NOTE] …` is an aside.

Anything else (raw HTML, images, nested lists, `####`) fails the build, so
nothing reaches the page that wasn't designed for it.

## Figures

Essays carry interactive diagrams in the style of Cursor's
[Git at any scale](https://cursor.com/blog/git-at-any-scale): flat, schematic
SVG drawings of a system (nodes, labels, arrows) that animate through its
steps, with play/pause and back/next controls, and sometimes a slider to
change an input and watch the result. The first are in
`Notes/ProductsPeopleLove/`.

### Placing one

A figure is a fenced block naming it, its body the caption:

````md
```figure push-flow
A push uploads its packs, then commits them in three phases.
```
````

The caption is plain Markdown, so the figure still reads as a sentence in
`/writing/<slug>/index.md`, in feeds, and to anyone without JavaScript.

### Building one

- **It belongs to its essay.** A figure lives in its essay's folder, named for
  what it draws: `Building/GitAtScale/PushFlow/PushFlow.tsx`, with its parts
  in their own folders beneath it, as any component's are. The essay's
  component hands its figures to the page by name:

  ```tsx
  const FIGURES = { 'push-flow': <PushFlow /> }

  export function GitAtScale() {
  	return <MarkdownPage slug='git-at-scale' figures={FIGURES} />
  }
  ```

  This is why each essay has a component of its own, rather than the catalog
  drawing every essay the same way.
- **Drawn in the figure inks.** Fill and stroke from `ui/figure/figureInk`:
  one ink at a few opacities (`ink`, `muted`, `line`, `faint`, `wash`),
  `blue` for progress and `orange` for what's lost, after Ramp's
  [How we built Steer](https://labs.ramp.com/research/how-we-built-steer/).
  Labels are `FigureLabel`, mono and, with `caps`, uppercase and spaced. The
  inks are the `--figure-*` variables in `globals.css`, so a figure follows
  light and dark mode with nothing of its own.
- **Animated on the client.** A figure that moves is a client component
  (`'use client'`), starts when it scrolls into view, and holds its first
  frame for readers who ask for reduced motion
  (`ui/motion/usePrefersReducedMotion`).
- **Named for what a reader sees.** A figure's steps are data in a `.ts`
  file beside it (`pushFlowSteps.ts`), so the drawing only maps steps to
  shapes.
- **Staged with the kit.** A stepped figure is `useFigureSteps` and a
  `SteppedFigure` around its shapes; one that takes input is a `FigureStage`
  with a `FigureDrawing` and `FigureSliders` of `FigureSlider`, started by
  `useFigureAnimates`. Shapes take their colour from `figureStroke` and
  `figureFill`, and `FigureRule`, `FigureBracket` and `FigureLabel` draw the
  lines, brackets and labels.

### How the pipeline carries it

`parseEssayMarkdown` reads a `figure` fence as
`{ kind: 'figure', name, caption }`, and `MarkdownPage`'s `figures` prop
reaches `MarkdownBlock`, which draws it in a captioned `ProseFigure`. A name
the essay doesn't pass fails the build.

A fence's words already count toward neither the reading time nor the table
of contents.
