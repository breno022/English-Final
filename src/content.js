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
//   <div class="figs"> ${photo(...)} </div>   photos side by side (see photo() below)
//   <p class="next">Next: try [[x]]</p> the dim line that ends every section
//
// If you use a backtick ( ` ) inside your writing, put a backslash before it:  \`

// The sections, in suggested reading order. `ls` and print.html use this list.
const SECTIONS = ["about", "dear_data", "artist_book", "playlist", "growth", "regrets", "future", "moments", "quotes"];

// Boot screen: one line every ~0.4s. An empty string is a blank line.
const BOOT = [
  `<span class="dim">Loading semester........................ done.</span>`,
  `<span class="dim">Last login: Fri Sep 11 08:00:00 on ENGW1111</span>`,
  ``,
  `Welcome to <span class="quote">~/semester</span>.`,
  `Type commands to explore.`,
  `New here? Type [[help]] and press Enter.`,
];

// Printed once, at the end of whichever section the reader opens last.
// That's also the moment readme.md unlocks: before it, ls doesn't list it and typing it fails.
const ALL_READ_HINT = `psst, real terminals have an [[ls]] command.`;

// A photo from src/images/ with a dim caption under it.
//   file:    the image's file name inside src/images/ (exact spelling, lowercase .jpg)
//   caption: the short dim line under the photo
//   alt:     a description of the photo for screen readers
// Until the file exists, a dashed placeholder box shows its file name instead.
const photo = (file, caption, alt) => `
  <figure>
    <img src="images/${file}" alt="${alt}">
    <figcaption>${caption}</figcaption>
  </figure>`;

// Swaps any photo whose file isn't in images/ yet for a dashed box naming the file.
// (Used by script.js and print.html; you don't need to touch it.)
const placeholdMissingPhotos = (root) => {
  root.querySelectorAll("img").forEach((img) => {
    const swap = () => {
      const box = document.createElement("div");
      box.className = "ph";
      box.textContent = `[ photo: ${img.getAttribute("src")} ]`;
      img.replaceWith(box);
    };
    if (img.complete && img.naturalWidth === 0) swap();
    else img.addEventListener("error", swap, { once: true });
  });
};

// The playlist from "Ninety Minutes", one entry per page in match order.
// Paste each song's link between the quotes after url: (Spotify, YouTube, etc.).
// While url is empty, the line shows a dim [ link ] instead.
const PLAYLIST = [
  { page: "Pre-game",             song: "Tempos Modernos",     artist: "Lulu Santos",    url: "https://www.youtube.com/watch?v=MVYZayhlLJ8" },
  { page: "Anthem",               song: "São Paulo FC anthem", artist: "",               url: "https://www.youtube.com/watch?v=CI2Nz_3gSNI" },
  { page: "Conceding",            song: "Everybody Hurts",     artist: "R.E.M.",         url: "https://www.youtube.com/watch?v=5rOiW_xY-kc" },
  { page: "Halftime",             song: "Marvins Room",        artist: "Drake",          url: "https://www.youtube.com/watch?v=JDb3ZZD4bA0" },
  { page: "Full Time",            song: "Não Desista Agora",   artist: "Filipe Ret",     url: "https://www.youtube.com/watch?v=h1IEZ4XR_NY" },
  { page: "Post-match Interview", song: "Mortal Man",          artist: "Kendrick Lamar", url: "https://www.youtube.com/watch?v=axwpgn3GRMs" },
];

// One playlist line: page name, song by artist, link (opens in a new tab).
const trackRow = ({ page, song, artist, url }) => `
  <div class="track">
    <span class="track-page">${page}</span>
    <span class="track-song">${song}${artist ? ` <span class="dim">by</span> ${artist}` : ""}</span>
    <span class="track-link">${url
      ? `<a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="Listen to ${song} (opens in a new tab)">listen ↗</a>`
      : `<span class="dim">[ link ]</span>`}</span>
  </div>`;

const CONTENT = {

// ─────────────────────────────────────────────────────────────
help: `
<h2 class="title">AVAILABLE COMMANDS</h2>
<div class="cmd-list">
  [[about]]       <span>what this project is, and why it's a terminal</span>
  [[dear_data]]   <span>what the data couldn't capture</span>
  [[artist_book]] <span>what it means to be human, through football + music</span>
  [[playlist]]    <span>the songs from my artist's book</span>
  [[growth]]      <span>September vs. December</span>
  [[regrets]]     <span>what I wish I had done differently</span>
  [[future]]      <span>what I'm taking with me</span>
  [[moments]]     <span>the parts that weren't on the syllabus</span>
  [[quotes]]      <span>lines that stuck with me</span>
  [[clear]]       <span>clear the screen</span>
</div>
<p class="dim">
  Suggested path: [[about]] → [[dear_data]] → [[artist_book]] → [[playlist]] → [[growth]] → [[regrets]] → [[future]] → [[moments]] → [[quotes]]<br>
  Tip: you can also click any blue command.
</p>
`,

// ─────────────────────────────────────────────────────────────
about: `
<h2 class="title">ABOUT THIS PROJECT</h2>
<p>This is my reflection for First-Year Writing; I decided to follow what this class has taught me the most: that not every English assignment must be an essay, so I've decided to go with a terminal.</p>
<p>When I found out the final could be anything, I wanted to make something that connected to my major. I'm a CS student, and I spend a lot of my time staring at screens like this one, so it felt right to reflect on a writing class using the tool I know best.</p>
<p>Writing and coding are different, but they have more in common than I expected. Both are iterative: you write a draft, it breaks, you fix it, you try again. Nobody gets it right on the first run. And both reward clarity over cleverness. A clever line of code that no one else can read is a bad line of code, and I think the same goes for a sentence.</p>
<p class="quote">"Creativity and innovation are not the issues here. Delving, tunneling, staring, saying are the elements necessary and sufficient. They have nothing to do with recombination--that's not where language comes from--and nothing to do with rules. They are neither a syntax, nor a "way with words." They are a reaching in and a tugging out." <span class="dim">- William Pierce</span></p>
<p>Pierce says those are the only things writing really needs. I built this so you'd have to do a little of that yourself. Nothing here scrolls by on its own, you’ll have to type, dig, and go looking. It's the closest thing I could make to how this semester actually felt, less like following instructions and more like poking around until something showed up.</p>
<p class="next">Next: try [[dear_data]]</p>
`,

// ─────────────────────────────────────────────────────────────
dear_data: `
<h2 class="title">DEAR DATA <span class="dim">· what the data couldn't capture</span></h2>
<p>When Ellen first explained Dear Data, I thought it was a basic data assignment. Pick some questions, count, draw. I'm used to data that "tells it like it is": put the numbers in a spreadsheet and a program spits out a bar chart in seconds. Drawing everything by hand meant I had to decide what each mark meant, and that changed the whole thing.</p>
<p>I made three cards:</p>
<ol class="tight">
  <li>What people take notes on: my econ classes were full of notebooks and iPads, my CS class ran almost entirely on laptops.</li>
  <li>Fly or breathe underwater? Every girl in the class picked flying. Every boy picked breathing underwater.</li>
  <li>Questions asked: 30 people in the room, 8 questions.</li>
</ol>
<!-- One row per card: front on the left, back (with the key) on the right. -->
<div class="figs">
  ${photo("dear-data-1-front.jpg", "card 1 front: what people take notes on", "Front of my Dear Data card on what people take notes on in my econ and CS classes")}
  ${photo("dear-data-1-back.jpg", "card 1 back, with the key", "Back of the note-taking card, with the hand-drawn key")}
  ${photo("dear-data-2-front.jpg", "card 2 front: fly or breathe underwater?", "Front of my Dear Data card on whether classmates would rather fly or breathe underwater")}
  ${photo("dear-data-2-back.jpg", "card 2 back, with the key", "Back of the fly-or-breathe-underwater card, with the hand-drawn key")}
  ${photo("dear-data-3-front.jpg", "card 3 front: questions asked", "Front of my Dear Data card on questions asked: 30 people in the room, 8 questions")}
  ${photo("dear-data-3-back.jpg", "card 3 back, with the key", "Back of the questions-asked card, with the hand-drawn key")}
</div>
<blockquote>"Observing is different from collecting." <span class="dim">- from my Dear Data reflection</span></blockquote>
<p>What the cards couldn't show was the connection between what I tracked and what came out of it. I could count who picked flying, but not why. I could count eight questions, but not what the other people in the room were thinking while they stayed quiet. The data gave me the pattern. Figuring out the why was on me, and that's where the actual thinking happened.</p>
<p>That turned out to be the real work. Every pattern had a story behind it that no tally could hold: how people were raised, what their classes train them to do, habits they carry from old classrooms into new ones. I could only make educated guesses about those stories, but guessing made me look harder at the people around me, and at myself. Some of what I was counting was me.</p>
<p>Marilyn vos Savant says knowledge comes from studying and wisdom comes from observing. Counting gave me knowledge. Asking why is the part that felt closer to wisdom. It also means I don't fully trust a chart that "tells it like it is" anymore. Every chart is somebody's choice about what to notice and what to leave out.</p>
<p>Looking back, Dear Data was the first time this class flipped how I write. I usually start with a thesis and go find evidence for it. Here I observed first and the meaning showed up later. That's pretty much McCann's "write toward what you want to know," and it's part of why this reflection is something you dig through instead of read top to bottom.</p>
<p class="quote">"Don't write what you know, write toward what you want to know." <span class="dim">- Colum McCann</span></p>
<p class="next">Next: try [[artist_book]]</p>
`,

// ─────────────────────────────────────────────────────────────
artist_book: `
<h2 class="title">ARTIST BOOK <span class="dim">· what it means to be human, through football + music</span></h2>
<p>This is the piece I'm proudest of, which is kind of funny, because going in I wouldn't have called myself an artist at all. I'm way more comfortable with code and numbers than with markers and cardstock.</p>
<p>The book is shaped like a football matchday program. Every page is one moment of a match, from the hope before kick-off to the final whistle, and each moment is paired with a song that carries the same feeling. The idea behind it is that being human means needing to feel our biggest emotions together, and football is where I feel that most.</p>
<p>Why football and music? Football is what connected me to my dad growing up, when he'd be away for long stretches traveling for work. Now that I live abroad, it's what keeps me connected to home. Music is the other half. It gets me through tough days, and it also gets me hyped when I need to. Putting the two together was the most honest answer I had to "what does it mean to be human."</p>
<div class="figs">
  ${photo("artist-book-cover.jpg", "cover", "The cover of my artist's book, designed like a football matchday program")}
  ${photo("artist-book-conceding.jpg", "Conceding page", "The Conceding page, about Brazil losing 7-1 to Germany, with the scoreboard covered")}
  ${photo("artist-book-halftime.jpg", "Halftime page", "The Halftime page, left almost empty on purpose")}
  ${photo("artist-book-scarf.jpg", "scarf on the last page", "The last page: a fan holding up a scarf with a tiny drawing from every page of the book")}
</div>
<p>The biggest risk was making it personal instead of safe. The Conceding page is about Brazil losing 7-1 to Germany in 2014. I covered the scoreboard, because what I remember isn't the score, it's the silence in the room. I kept the Portuguese lyrics and wrote my own translations. I left the Halftime page almost empty, which felt like not doing enough, but loneliness is the absence of other people, so the emptiness was the point. And I only had three borrowed sheets of paper, so everything got sketched in pencil first. No undo button.</p>
<p>A lot of it didn't go to plan. I wanted a ticket in an envelope on the back cover with a QR code to a playlist of every song, and I ran out of time. I swapped songs on the Pre-game, Conceding and Post-match pages over and over. Every swap felt like failing at the time. Looking back, those were the drafts that showed me what the book was actually about. It's the same iterative loop as writing or coding, just with way higher stakes per page.</p>
<blockquote>"Failure is what makes us need each other, and being continuous with each other is what makes failure survivable." <span class="dim">- from my artist's book reflection</span></blockquote>
<p>That's what the book taught me. Nobody gets through ninety minutes without conceding something. But you're never conceding alone.</p>
<p>My favorite page is the last one: a guy holding up a scarf with a tiny drawing from every page of the book on it. It's the whole match in one image. No page stands alone, the same way none of us does.</p>
<p>The playlist never made it onto the back cover, so it lives here instead. Type [[playlist]] to hear every song from the book.</p>
<p class="next">Next: try [[playlist]]</p>
`,

// ─────────────────────────────────────────────────────────────
// Built from PLAYLIST above; edit the songs and links there.
playlist: `
<h2 class="title">PLAYLIST <span class="dim">· Ninety Minutes</span></h2>
<p class="dim tight">The QR code that never made it onto the back cover.</p>
<div class="tracks">${PLAYLIST.map(trackRow).join("")}
</div>
<p class="next">Next: try [[growth]]</p>
`,

// ─────────────────────────────────────────────────────────────
growth: `
<h2 class="title">GROWTH <span class="dim">· diff september.txt december.txt</span></h2>
<div class="diff">
  <p class="del">pick a thesis, build an outline around it, find evidence that fits</p>
  <p class="add">treat the thesis like a hypothesis, then go check it</p>
</div>
<div class="diff">
  <p class="del">sleep through an 8 a.m. class (and an earthquake)</p>
  <p class="add">actually get out of bed and show up</p>
</div>
<div class="diff">
  <p class="del">don't raise my hand, don't talk to people I don't know</p>
  <p class="add">talk in discussion, talk to people I don't know</p>
</div>
<div class="diff">
  <p class="del">an English assignment = an essay</p>
  <p class="add">an English assignment = whatever form says it best</p>
</div>
<p>In September, writing meant picking a thesis, building an outline around it, and hunting for evidence that agreed with me. Now I treat a thesis more like a hypothesis. I step back and ask what else it could imply, and I look for other ways to check it, like actually observing instead of just collecting quotes that already agree. Dear Data is where that started, as I counted first and the meaning showed up later.</p>
<p>The habits changed too. In September, an earthquake couldn't have gotten me up for an 8 a.m. class. Now I actually have the willpower to get out of bed and show up. The bigger change is that I'm more social. I used to stay quiet in class and stick to people I already knew. But a discussion-based class doesn't really let you hide, and once Dear Data turned my own silence into a number, it was hard to keep ignoring it. Talking to people I don't know used to feel like a risk. By the end of the semester it started to feel like the point.</p>
<p>I also came in believing two things I don't anymore. One: that an English assignment means an essay. This reflection is a terminal, my artist's book was a matchday program, and Dear Data was postcards. Two: that data "tells it like it is." Every chart is somebody's choices, and so is every essay.</p>
<p class="quote">"Don't write what you know, write toward what you want to know."<br><span class="dim">- Colum McCann</span></p>
<p>Looking back, I did this more than I realized, mostly without planning to. Dear Data started with questions and no conclusion. In the artist's book, I kept swapping songs until each page told me what it was actually about, and the book's argument came at the end, not the start. Even this site started as an idea for a format before I knew what I'd say in it. Figuring that out is what this whole reflection is.</p>
<p class="next">Next: try [[regrets]]</p>
`,

// ─────────────────────────────────────────────────────────────
regrets: `
<h2 class="title">REGRETS <span class="dim">· what I'd do differently</span></h2>
<p>Honestly, I don't think I phoned in any assignment this semester. I gave each one my best. My regret is less about effort and more about timing, since I bascially procrastinated everything and would have to do it the day before. The work still got done, but it got done under pressure, and pressure cuts things. The clearest example is the artist's book. I planned a ticket in an envelope on the back cover with a QR code to a playlist of every song, and I ran out of time. If I had started earlier, it would be in the book instead of on this website.</p>
<p>The other thing I'd change is how I came to discussion. This class runs on conversation, and the best way to join one is to bring something to it. I should've brought more quotes to class. Lines I'd marked in the reading, ready to throw into the discussion. Showing up with something in hand makes it a lot easier to speak, and a lot harder to stay quiet.</p>
<p>If I could tell day-one me one thing, it would be simple:</p>
<blockquote class="tight">actually show up.</blockquote>
<p>Not just physically at 8 a.m., although that too. Show up ready; with a quote to share and with the work started before the night before.</p>
<p class="next">Next: try [[future]]</p>
`,

// ─────────────────────────────────────────────────────────────
future: `
<h2 class="title">FUTURE <span class="dim">· what I'm taking with me</span></h2>
<p>The biggest thing I'm keeping is observing before deciding. I used to start with an answer and go find evidence for it. Now I try to look first and let the point show up from what I notice. The second is asking questions. I don't want to be one of the quiet ones in my own data anymore, even when a question feels obvious.</p>
<p>The first place I'll use this is the co-op search. Applying for jobs is mostly writing about yourself, and the easy move is to pick a story and force everything into it. I'd rather actually look at what each company does and what I've actually done, and build from there. Interviews are the same, as the people who ask good questions are the ones who stand out, and that's the habit this class pushed me toward.</p>
<p>I'm also taking the creativity this class pulled out of me. In September I wouldn't have called myself creative. I'm a code-and-numbers person. Then I made postcards out of data, a matchday program out of three borrowed sheets of paper, and a reflection you have to type your way through. Somewhere in there I realized creativity isn't a separate skill from what I already do. It's mostly making choices on purpose, and that's what building software is too. Every app is a choice about how someone will experience it, and every chart is a choice about what people will notice. Dear Data taught me that, and I want to bring it into everything I build. I also learned that constraints help. Three sheets and no undo button made me think harder about every page than unlimited space ever would. Next time I'm stuck on a project, I want to remember that the weird idea is sometimes the right one. A terminal for an English class worked out.</p>
<p>My goal for next semester is simple: start earlier. My regrets section says it already. Everything this semester got done, but too much of it got done the night before. Next time I want enough room to draft, step away, and come back, because that's when the second draft gets better than the first.</p>
<p class="next">Next: try [[moments]]</p>
`,

// ─────────────────────────────────────────────────────────────
// <h3 class="sub"> is a bold subheading inside a section.
moments: `
<h2 class="title">MOMENTS <span class="dim">· the parts that weren't on the syllabus</span></h2>

<h3 class="sub">COW POOP</h3>
<p class="tight">Sanna's conversation starter was "What's your favorite niche smell?" and her answer was cow poop. Everyone laughed, and then it turned out she wasn't alone, three more of us said it too, me included. For all of us, it came with good memories attached. After that it became a running thing in class. And it made sense. Smell is weirdly tied to memory, one whiff and you're back somewhere you haven't thought about in years. A joke answer ended up being one of the most honest moments of the semester.</p>

<h3 class="sub">FORGETTING MY FIRST LANGUAGE</h3>
<p class="tight">My favorite reading this semester was Jenny Liao's "Forgetting My First Language."</p>
<blockquote>"No one prepared me for the heartbreak of losing my first language." <span class="dim">— Jenny Liao</span></blockquote>
<p>Liao writes about Cantonese slipping away as English takes over, and how losing the language means losing a way to really talk to her parents. I connected to it on a deeper level than any other reading. I live in English now, thousands of miles from home, and Portuguese is the language of my family and where I'm from. It's part of why I kept the Portuguese lyrics in my artist's book and translated them myself. A language isn't only words. It's who you get to be close to.</p>

<h3 class="sub">ARTIFACT DAY</h3>
<p class="tight">One class, everyone brought an artifact that meant something to them personally and explained why. I brought a soccer jersey. To anyone else it's just a shirt, but for me it's years of watching games with my dad, especially when he was away traveling for work and football was the thing we shared. Now that I live abroad, it's also how I stay connected to home. I'd never really said that out loud to a room full of people I mostly knew from 8 a.m. discussions. Hearing everyone's stories did more for the class than any discussion question. We'd been sitting in the same room at 8 a.m. for weeks, but that was the day it started to feel like a community. I was really grateful for it.</p>

<p class="next">Next: try [[quotes]]</p>
`,

// ─────────────────────────────────────────────────────────────
quotes: `
<h2 class="title">QUOTES <span class="dim">· lines that stuck with me</span></h2>
<div class="pair">
  <blockquote>"The 'humanism' of the banking approach masks the effort to turn women and men into automatons." <span class="dim">- Paulo Freire, "The Banking Concept of Education"</span></blockquote>
  <p>This one hit close to home. I grew up in a school system built around memorizing for the ENEM, and it felt rigorous at the time. Freire made me see what it was also training me to do: absorb answers instead of questioning them.</p>
</div>
<div class="pair">
  <blockquote>"No one can be authentically human while he prevents others from being so." <span class="dim">- Paulo Freire, "The Banking Concept of Education"</span></blockquote>
  <p>This is basically the argument of my artist's book. My joy at a goal only feels real because the people around me feel it too. Being human isn't something you can do alone.</p>
</div>
<div class="pair">
  <blockquote>"Many brilliant people think they're not." <span class="dim">- Sir Ken Robinson, "Changing Education Paradigms"</span></blockquote>
  <p>Before the artist's book, I wouldn't have called myself an artist at all. I'm a code-and-numbers person. This line is a reminder that the labels school gives you, or that you give yourself, aren't the full picture.</p>
</div>
<div class="pair">
  <blockquote>"Reality has a blunt force that is too brutal to put into words." <span class="dim">- David Means, "The Depletion Prompts"</span></blockquote>
  <p>That's the Conceding page. When Brazil lost 7-1, nobody had words for it, so I covered the scoreboard and let the page stay quiet. Sometimes the most honest thing writing can do is admit where words run out.</p>
</div>
<div class="pair">
  <blockquote>"Suffering is the story we tell ourselves of our pain." <span class="dim">- Eula Biss, "The Pain Scale"</span></blockquote>
  <p>A number can measure pain, but it can't tell its story. That's the lesson of Dear Data too: the data gave me the pattern, but the meaning came from the story I built around it.</p>
</div>
<p class="next">Back to [[help]]</p>
`,

// ─────────────────────────────────────────────────────────────
// Hidden: not listed in help. Unlocks after every section is read, then shows up in ls.
readme: `
<h2 class="title">README.md <span class="dim">· the reflection on the reflection</span></h2>
<p>Well have to have read everything to be here, and for you to have read everything you must be Ellen, so here's the "metacognition" you suggested :)</p>
<p>Why a terminal? I could have written an essay, and I've written plenty of those. But a terminal does something an essay can't: it doesn't say anything until you ask. You have to type a command to get an answer. That's Freire's banking model flipped around. Nothing here gets deposited into you. If you've made it to this file, it's because you kept asking.</p>
<p>Splitting the reflection into commands was harder than writing one essay. An essay lets you hide the structure inside transitions. Here every section had to stand on its own, and I had to decide what counted as a section, what order to suggest, and what to hide. It felt a lot like Dear Data, where I had to decide what every mark on the card meant. Every design choice was also a choice about what mattered.</p>
<p>While I was building it, I noticed something I hadn't planned. Every project this semester ended up being about the same few things: observing before deciding, asking questions instead of absorbing answers, and the fact that we feel the biggest things together. Dear Data, the artist's book, and this site are three different forms making the same argument. I didn't see that until I put them side by side.</p>
<p>I also learned something about myself. My comfort zone is structure, such as systems or code, a clear frame. That's why this reflection is a terminal. But the parts I'm proudest of didn't come from the structure, they came rather from personal things, such as watching football with my dad, the silence after the 7-1, admitting I was one of the quiet ones. The frame is what got me started. The personal stuff is what made it worth reading.</p>
<p>If I did this again, I'd start earlier. You've heard that one already.</p>
<p>And I think that now, now I like this class, I enjoyed it. </p>
<p class="next">Thanks for digging. Type [[help]] to see everything else.</p>
`,

};
