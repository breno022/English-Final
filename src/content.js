// content.js: ALL the writing for ~/semester lives here.
// You can edit the reflection without touching script.js.
//
// HOW TO WRITE IN THIS FILE
//   • Each command is one entry in CONTENT, written as plain HTML inside `backticks`.
//   • [[name]] becomes a clickable blue command, e.g.  Next: try [[artist_book]]
//   • Anything in [ square brackets ] is a placeholder for your own writing.
//   • Each <p> or block is separated by one blank line on screen automatically.
//
//   <h2 class="title">TITLE <span class="dim">· subtitle</span></h2>   amber section title
//   <p>...</p>                          a normal paragraph
//   <span class="dim">...</span>        grey text (attributions, asides)
//   <p class="quote">"..."</p>          amber quotation line
//   <blockquote>"..."</blockquote>      amber quotation with a ">" in front
//   <div class="diff">                  red/green diff lines (the - and + are added for you)
//     <p class="del">old</p> <p class="add">new</p>
//   </div>
//   <div class="figs"> ... </div>       images side by side
//     <img src="images/file.jpg" alt="Describe what the photo shows">
//   <p class="caption">fig 1. ...</p>   dim caption under images
//   <p class="next">Next: try [[x]]</p> the dim line that ends every section
//
// If you use a backtick ( ` ) inside your writing, put a backslash before it:  \`

// The sections, in suggested reading order. `ls` and print.html use this list.
const SECTIONS = ["about", "dear_data", "artist_book", "growth", "regrets", "future", "quotes"];

// Boot screen: one line every ~0.4s. An empty string is a blank line.
const BOOT = [
  `<span class="dim">Loading semester........................ done.</span>`,
  `<span class="dim">Last login: Mon Sep 8 08:00:00 on first-year-writing</span>`,
  ``,
  `Welcome to <span class="quote">~/semester</span>.`,
  `This is my final reflection. Type commands to explore it.`,
  `New here? Type [[help]] and press Enter.`,
];

// Printed once, right after the reader has opened every section in SECTIONS
// (skipped if they already found ls or the readme on their own).
const ALL_READ_HINT = `You've read every section in help... but not every file. psst, real terminals have an [[ls]] command.`;

const CONTENT = {

// ─────────────────────────────────────────────────────────────
help: `
<h2 class="title">AVAILABLE COMMANDS</h2>
<div class="cmd-list">
  [[about]]       <span>what this project is, and why it's a terminal</span>
  [[dear_data]]   <span>the piece I'm proudest of</span>
  [[artist_book]] <span>what it means to be human, through football + music</span>
  [[growth]]      <span>September vs. December</span>
  [[regrets]]     <span>what I wish I had done differently</span>
  [[future]]      <span>what I'm taking with me</span>
  [[quotes]]      <span>favorite lines from the semester</span>
  [[clear]]       <span>clear the screen</span>
</div>
<p class="dim">
  Suggested path: [[about]] → [[dear_data]] → [[artist_book]] → [[growth]] → [[regrets]] → [[future]]<br>
  Tip: you can also click any blue command.
</p>
`,

// ─────────────────────────────────────────────────────────────
about: `
<h2 class="title">ABOUT THIS PROJECT</h2>
<p>[ 2-3 sentences: what this is and why a terminal instead of an essay. How you got the idea. ]</p>
<p>[ The CS connection: my major, and how code and writing are both ways of thinking out loud. ]</p>
<p class="quote">"Delving, tunneling, staring, saying..." <span class="dim">— William Pierce</span></p>
<p>[ 1-2 sentences tying the quote to the reader digging for the reflection. ]</p>
<p class="next">Next: try [[dear_data]]</p>
`,

// ─────────────────────────────────────────────────────────────
dear_data: `
<h2 class="title">DEAR DATA <span class="dim">· the piece I'm proudest of</span></h2>
<p>[ What the project was and what I tracked. ]</p>
<div class="figs">
  <div class="ph">[ photo: postcard front ]</div>
  <div class="ph">[ photo: postcard back ]</div>
  <!-- When you have the photos, swap each placeholder for:
  <img src="images/dear-data-front.jpg" alt="Describe what the postcard shows"> -->
</div>
<p class="caption">fig 1. [ caption ]</p>
<blockquote>"[ a line from my Dear Data reflection ]"</blockquote>
<p>[ Why I'm proudest of it. What the data showed, and what it couldn't capture. ]</p>
<p class="next">Next: try [[artist_book]]</p>
`,

// ─────────────────────────────────────────────────────────────
artist_book: `
<h2 class="title">ARTIST BOOK <span class="dim">· what it means to be human, through football + music</span></h2>
<p>[ The theme, and why football + music. ]</p>
<div class="figs">
  <div class="ph">[ photo: a page spread ]</div>
  <div class="ph">[ photo: another page ]</div>
</div>
<p class="caption">fig 2. [ caption ]</p>
<blockquote>"[ an excerpt from my plan or progress report ]"</blockquote>
<p>[ The process, from plan to final book: what changed along the way. ]</p>
<p>[ What I'd change if I made it again. ]</p>
<p class="next">Next: try [[growth]]</p>
`,

// ─────────────────────────────────────────────────────────────
growth: `
<h2 class="title">GROWTH <span class="dim">· diff september.txt december.txt</span></h2>
<div class="diff">
  <p class="del">[ how I approached writing in September ]</p>
  <p class="add">[ how I approach it now ]</p>
</div>
<div class="diff">
  <p class="del">[ an old habit, e.g. how I handled the 8 a.m. class ]</p>
  <p class="add">[ what replaced it ]</p>
</div>
<!-- Use 2 to 4 pairs. Copy a <div class="diff"> block to add one. -->
<p>[ A paragraph on what changed and why, with a quote from an early piece next to a quote from a recent one. ]</p>
<p class="quote">"Don't write what you know, write toward what you want to know."<br><span class="dim">— Colum McCann</span></p>
<p class="next">Next: try [[regrets]]</p>
`,

// ─────────────────────────────────────────────────────────────
regrets: `
<h2 class="title">REGRETS <span class="dim">· what I wish I had done differently</span></h2>
<p>[ Opening: an honest sentence or two about looking back. ]</p>
<p>[ Regret 1: a specific example about a text or assignment. ]</p>
<p>[ Regret 2: a specific example about a habit. ]</p>
<p>[ Regret 3 (optional). ]</p>
<blockquote>"[ advice to day-one me ]"</blockquote>
<p class="next">Next: try [[future]]</p>
`,

// ─────────────────────────────────────────────────────────────
future: `
<h2 class="title">FUTURE <span class="dim">· what I'm taking with me</span></h2>
<p>[ What I'm keeping from this class. ]</p>
<p>[ How writing connects to CS: a specific class or project where I'll use it. ]</p>
<p>[ One goal. ]</p>
<p class="next">Next: try [[quotes]]</p>
<p class="hint">psst, real terminals have an ls command.</p>
`,

// ─────────────────────────────────────────────────────────────
quotes: `
<h2 class="title">QUOTES <span class="dim">· favorite lines from the semester</span></h2>
<div class="pair">
  <p class="quote">"[ quote 1 ]" <span class="dim">— [ source ]</span></p>
  <p>[ one-line note on why it stuck with me ]</p>
</div>
<div class="pair">
  <p class="quote">"[ quote 2 ]" <span class="dim">— [ source ]</span></p>
  <p>[ one-line note ]</p>
</div>
<div class="pair">
  <p class="quote">"[ quote 3 ]" <span class="dim">— [ source ]</span></p>
  <p>[ one-line note ]</p>
</div>
<!-- 3 to 5 quotes. Copy a <div class="pair"> block to add one. -->
<p class="next">Back to [[help]]</p>
`,

// ─────────────────────────────────────────────────────────────
// Hidden: not listed in help. Found through ls (or the hint at the end of future).
readme: `
<h2 class="title">README.md <span class="dim">· the reflection on the reflection</span></h2>
<p>You found it. This is the reflection on the reflection.</p>
<p>[ Why I chose this structure: a terminal you dig through instead of an essay you scroll. ]</p>
<p>[ What building it taught me about how I think and write. ]</p>
<p>[ Write this section last. ]</p>
<p class="next">Thanks for digging. Type [[help]] to see everything else.</p>
`,

};
