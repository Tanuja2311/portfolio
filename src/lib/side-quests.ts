// ─────────────────────────────────────────────────────────────────────────────
// Side Quests: weekend side projects, published as a weekly mini-series.
//
// LAUNCH DAY: flip SIDE_QUESTS_LIVE to true. That one switch:
//   - shows the Side Quests section on the home page
//   - adds the Side Quests pages to the sitemap
//   - lets search engines index /side-quests (it is noindex until then)
// Until then everything is reachable by direct link only, like Triibe100.
//
// Drafts (draft: true) only render in `npm run dev`, never on Vercel.
// ─────────────────────────────────────────────────────────────────────────────

export const SIDE_QUESTS_LIVE = true;

const SHOW_DRAFTS = process.env.NODE_ENV === "development";

// Link preview (X, LinkedIn, iMessage) for every Side Quests page. 1200x630.
export const OG_IMAGES = [
  { url: "/side-quests/og-side-quests.png", width: 1200, height: 630, alt: "Side Quests: Monaco 2022, rebuilt from Ferrari's pit wall" },
];

// ─── Content blocks ─────────────────────────────────────────────────────────
// Episodes are written as a list of blocks so each one stays plain data.
export type Block =
  | { type: "p";     text: string }
  | { type: "h2";    text: string }
  | { type: "img";   src: string; alt: string; caption?: string; size?: "small" } // small: a reaction image, not a full-width figure
  | { type: "list";  items: string[] }
  | { type: "quote"; text: string }
  | { type: "link";  href: string; label: string }
  // A playable prototype from /public. height is the starting height in px; the frame then
  // resizes to fit the prototype. The caption gets an "Open full screen" link automatically.
  | { type: "embed"; src: string; title: string; height: number; caption?: string }
  // A car that crosses the screen from left to right when it comes into view (used to sign off the finale).
  | { type: "car" };

export interface Series {
  slug:    string;
  title:   string;
  tagline: string;
  status:  "running" | "wrapped";
  draft?:  boolean;
}

export interface Episode {
  slug:    string;            // URL: /side-quests/<slug>
  kind:    "episode" | "drop"; // "drop" = one-off (e.g. Midjourney), no series
  series?: string;            // Series slug, for kind "episode"
  number?: number;            // Episode number within its series
  title:   string;
  date:    string;            // Publish date, YYYY-MM-DD
  summary: string;            // One or two lines for the listing
  tags?:   string[];
  body:    Block[];
  nextUp?: string;            // What comes next (what, not when)
  thumb?:  Thumb;             // Preview shown next to the episode in lists
  draft?:  boolean;
}

// A still image, or a short muted loop with the image as its poster.
// The loop only plays for people who haven't asked their device for reduced motion.
export interface Thumb {
  image:  string;             // 16:9, about 640x360
  video?: string;             // .mp4 path; a .webm with the same name is used first if present
}

export interface Question {
  id:       string;
  text:     string;
  addedOn:  string;           // YYYY-MM-DD
  thoughts?: string;          // Optional, for when you have a partial answer
}

// ─── Series ─────────────────────────────────────────────────────────────────
export const SERIES: Series[] = [
  {
    slug:    "monaco-2022",
    title:   "Monaco 2022",
    tagline: "One race, rebuilt from Ferrari's pit wall with real data and interface motion. Could it have been a Ferrari 1-2?",
    status:  "running",
  },
];

// ─── Episodes and drops ─────────────────────────────────────────────────────
export const EPISODES: Episode[] = [
  {
    slug:    "monaco-2022-ep-00-why-monaco",
    kind:    "episode",
    series:  "monaco-2022",
    number:  0,
    title:   "Why Monaco 2022",
    date:    "2026-10-24",
    summary: "One race, one pit wall, and the data that lied to me on day one.",
    tags:    ["F1", "Data", "Interface motion"],
    thumb:   { image: "/side-quests/monaco-2022/thumbs/ep00-why-monaco-thumb.jpg" },
    body: [
      { type: "p", text: "At least one Ferrari made the podium in Monaco in 2022. It could have been two. That sentence is the whole series." },
      { type: "p", text: "For the next few months I'm rebuilding that race as a story told through interface motion: the timing tower, the pit lane panel, the radio cards, the way F1 TV graphics move. Real data, real lap times, real radio moments. I'm building it on weekends and publishing what I have on race weekends, finished or not. This is episode zero: why this race, and what I found when I opened the data." },
      { type: "h2", text: "Why this race" },
      { type: "list", items: [
        "The track. Monaco is one of the most historic tracks in F1, and the hairpin is my favourite corner on any of them. It's the slowest corner on the calendar. Watching twenty cars squeeze through it is lovely. Driving it in the rain must be chaos.",
        "The people. It was Charles's home race, and he started on pole. Carlos is my absolute favourite driver, and he finished second.",
        "The conditions. It rained. When it rains the field levels out, and the race comes down to driver skill and the right strategy. That's the part I want to dig into.",
      ] },
      { type: "h2", text: "Whose side I'm on" },
      { type: "p", text: "I couldn't pick between Charles and Carlos, so I picked Ferrari. You watch this race from the Ferrari pit wall, seeing both cars at once. Carlos is in front by default. Nobody needs to know why." },
      { type: "p", text: "Along the way, a strategist joins the pit wall: Rosso, an AI like Claude. Its job is to find what would have given Ferrari a 1-2 with Carlos winning. It's also allowed to say no. A strategist that only tells you what you want to hear isn't a strategist." },
      { type: "h2", text: "The data lied to me on day one" },
      { type: "p", text: "I pulled the race data with FastF1, a free Python library that reads F1's own timing feed: lap times, tyre stints, pit stops, car positions four times a second, weather, every race control message. Then I started checking it." },
      { type: "p", text: "The weather data says it rained until the end. It didn't. Everyone was on slick tyres from lap 22. So the drying track in my version comes from track temperature, lap times and tyre changes instead of the rain flag." },
      { type: "p", text: "The tyre data disagreed with Pirelli. FastF1 showed both Ferraris changing tyres at the red flag. Pirelli's official chart showed no change at all. I went back to the raw timing feed: \"tyres not changed\", nine laps already on the set. Pirelli was right. FastF1 only opened a new stint because the cars drove through the pit lane during the stoppage." },
      { type: "quote", text: "At the restart, Carlos was on hard tyres with nine laps on them. Pérez, the car he lost to by 1.154 seconds, had just switched to mediums." },
      { type: "p", text: "Red Bull changed under the red flag. Ferrari didn't. That was a decision, not bad luck." },
      { type: "list", items: [
        "Carlos gambled on staying out on full wets while Charles switched to intermediates, and on lap 19 Carlos led the Monaco Grand Prix.",
        "On lap 21 Ferrari brought both cars in on the same lap. Charles spent 28.0 seconds in the pit lane to Carlos's 24.6. About 3.4 seconds of that was waiting behind his teammate.",
        "Pérez's stop a lap later took 24.6 seconds too. Red Bull didn't win in the pit lane. They won on track: one more fast lap on intermediates while Carlos was on his out-lap on cold tyres, stuck behind a lapped Latifi.",
      ] },
      { type: "img", src: "/side-quests/monaco-2022/ep00-tower-lap23-cropped.png", alt: "Timing tower at lap 23 in the series' visual language: 1 Pérez, leader, on hards; 2 Sainz, 2.302 seconds behind; 3 Verstappen at pit exit; 4 Leclerc, 9.810 seconds behind; 8 Alonso, still on wets.", caption: "Lap 23 from the real data, in my own timing tower: Pérez leads, Carlos 2.3 s behind, Verstappen leaving the pits." },
      { type: "h2", text: "What the broadcast didn't connect" },
      { type: "p", text: "I rewatched the highlights and screenshotted the graphics. Six frames from laps 18 to 23 tell exactly how Ferrari lost the lead: Charles pits, Carlos leads, Carlos is in the box while Charles is on the radio, Pérez leads, then Red Bull 1-2 and Ferrari 3-4." },
      { type: "p", text: "Every piece is on screen. Nothing connects them. Nothing says \"Charles is about to queue behind Carlos\" or \"Red Bull is pitting a lap later to jump you.\" That gap is what I'm designing for: the same broadcast language, but showing cause and effect." },
      { type: "h2", text: "What I set up this week" },
      { type: "list", items: [
        "The data, exported for all 20 cars, with my corrections written into the export script so they're never lost.",
        "A visual language: near-black surfaces, Pirelli's tyre colours, F1's timing colours, Titillium Web, and Ferrari red as the only accent. Every team gets its colour plus a three-letter tag, because four teams were blue in 2022 and colour alone isn't enough.",
        "A storyboard and a first prototype of the opening, which you'll see tomorrow.",
      ] },
      { type: "img", src: "/side-quests/monaco-2022/ep00-red-flag-storyboard-cropped.png", alt: "Storyboard frame of the rain loader: a dark, rain-streaked screen reading Monaco Grand Prix, Sunday 29 May 2022, Monte Carlo. A race control banner says red flag, and the race start time 15:16 is crossed out and replaced with SUSPENDED in red.", caption: "A frame from the rain loader storyboard: the moment race control red-flags the start." },
    ],
    nextUp: "The rain loader: an hour of delay, told in six seconds, using only what race control actually said.",
  },
  {
    slug:    "monaco-2022-ep-01-rain-loader",
    kind:    "episode",
    series:  "monaco-2022",
    number:  1,
    title:   "The rain loader",
    date:    "2026-10-25",
    summary: "An hour of rain delay, told in six seconds, using only what race control actually said.",
    tags:    ["F1", "Interface motion", "Loading states"],
    thumb:   {
      image: "/side-quests/monaco-2022/thumbs/ep01-rain-loader-thumb.jpg",
      video: "/side-quests/monaco-2022/thumbs/ep01-rain-loader-thumb.mp4",
    },
    body: [
      { type: "p", text: "Every race replay needs a way in. My first idea was the obvious one: five red lights, then lights out. Then I checked the data. There was no lights out in Monaco in 2022." },
      { type: "h2", text: "What actually happened" },
      { type: "p", text: "Lights out was due at 15:00, and it was pouring. Race control suspended the start and pushed the formation lap to 15:09, then to 15:16, behind the Safety Car with every car on full wets. Then came the red flag. The race finally got going at 16:05, behind the Safety Car, with a rolling start." },
      { type: "p", text: "So my loader isn't a countdown. It's a countdown that keeps failing. That's more honest to the day, and a lot more fun to design." },
      { type: "embed", src: "/side-quests/monaco-2022/play/ep01-rain-loader.html", title: "The rain loader, Monaco 2022 episode 1", height: 760, caption: "Press Replay to watch it again, or Calm for the version without motion." },
      { type: "h2", text: "Six beats, all real" },
      { type: "p", text: "Every message and every time on screen comes from race control's own log, which I pulled with FastF1. I didn't write a single word of it. The loader has six beats:" },
      { type: "list", items: [
        "15:00. Rain on the lens, the original start time.",
        "Start procedure suspended. 15:00 gets crossed out and 15:09 takes its place.",
        "Formation lap at 15:16, behind the Safety Car, on extreme wets.",
        "Red flag. The clock stops showing a time and says SUSPENDED.",
        "The rain eases. The race will resume at 16:05.",
        "Safety car will enter pits: rolling start. Over to the race.",
      ] },
      { type: "p", text: "The crossed-out times are my favourite part. A loading screen usually hides how long you've been waiting. This one shows you every time it was wrong." },
      { type: "h2", text: "What I threw away" },
      { type: "list", items: [
        "The five red lights. They're iconic, and they never happened that day.",
        "A 3 second version. I built it first, because loaders should be fast. Watching it stressed me out: I couldn't read the messages and my attention went all over the place. Six seconds is slow enough to read and still short enough not to annoy anyone.",
        "Two orange glows for the Safety Car's lights. In my head they were headlights through the rain. On screen they looked like two candles. I deleted them and doubled the rain instead, heaviest at the red flag.",
      ] },
      { type: "h2", text: "Two small details" },
      { type: "list", items: [
        "Calm mode. If your device asks for reduced motion, or you press Calm, the movement goes away and the same six messages appear as a plain text log next to the grid.",
        "Return visits. Nobody wants to sit through an intro twice, so a return visit only plays the last two beats, and there's always a Skip intro button. You can try it with Play as a return visit.",
      ] },
      { type: "p", text: "The rain is a 2D canvas sketch of what the 2022 footage looks like: haze, and drops sitting on the lens. The final build will use a shader for real water distortion." },
      { type: "p", text: "Personal concept. Not affiliated with Formula 1 or Scuderia Ferrari." },
    ],
    nextUp: "The rolling start: laps 1 to 8, all 20 cars behind the Safety Car, and my favourite corner from above.",
  },
  {
    slug:    "monaco-2022-ep-02-rolling-start",
    kind:    "episode",
    series:  "monaco-2022",
    number:  2,
    title:   "The rolling start",
    date:    "2026-10-31",
    summary: "Eight quiet laps of Monaco, all 20 cars, and the corner where the whole field bunches up.",
    tags:    ["F1", "Interface motion", "Data"],
    thumb:   {
      image: "/side-quests/monaco-2022/thumbs/ep02-rolling-start-thumb.jpg",
      video: "/side-quests/monaco-2022/thumbs/ep02-rolling-start-thumb.mp4",
    },
    body: [
      { type: "p", text: "Episode 1 ended where the race finally began. At 16:05 the Safety Car led the field away, and on lap 2 race control sent the message everyone had waited an hour for: safety car will enter pits, rolling start." },
      { type: "p", text: "This episode is the first eight laps. Nothing dramatic happens in them. Nobody at the front passes anybody. That's exactly why I picked them: if a race replay can make eight quiet laps of Monaco worth watching, it can handle anything." },
      { type: "embed", src: "/side-quests/monaco-2022/play/ep02-rolling-start.html", title: "The rolling start, Monaco 2022 episode 2", height: 900, caption: "Press Hairpin cam to zoom onto my favourite corner." },
      { type: "h2", text: "What's on screen" },
      { type: "p", text: "All 20 cars, from their real positions twice a second. The timing tower is worked out live from where the cars are on track." },
      { type: "list", items: [
        "Two laps behind the Safety Car, then the rolling start.",
        "Charles leads, Carlos is second, Pérez third, Verstappen fourth. That order holds for all eight laps.",
        "After lap 8, Charles is 3.0 seconds ahead of Carlos, 5.0 ahead of Pérez and 6.6 ahead of Verstappen.",
        "The track is drying. Charles's lap times drop from 1:43.2 on lap 3 to 1:37.4 on lap 8, almost six seconds in five laps.",
        "The front four all stay on full wets. Schumacher (lap 4), then Vettel and Tsunoda (lap 6), gamble on intermediates early.",
      ] },
      { type: "h2", text: "The accordion" },
      { type: "p", text: "Monaco's hairpin is the slowest corner in Formula 1, about 44 km/h. I wanted you to feel that without reading a number. So every car leaves a short trail of where it was a moment ago. On the straights the trails stretch out. At the hairpin they shrink to almost nothing, and the field visibly bunches up, every single lap." },
      { type: "p", text: "It's my favourite corner, so it also gets its own camera. Hairpin cam zooms the map right onto it, and car codes appear once you're close enough to read them." },
      { type: "h2", text: "Making eight laps watchable" },
      { type: "list", items: [
        "Auto speed. While the Safety Car leads, playback runs at 4× so you can follow the rolling start. From the green flag it ramps up to 16×, the lap skip, so all eight laps take under two minutes.",
        "The Safety Car is a guess. Its position isn't in the data, so I draw it just ahead of the leader and label it as an estimate. A labelled guess is better than pretending.",
        "Calm mode turns off the camera moves and the trails. The cars and the tower still update, they just don't slide.",
      ] },
      { type: "p", text: "My favourite race control message from that afternoon has nothing to do with racing: \"Pink head padding material must be used.\" It's real, and it's in the log." },
      { type: "p", text: "Personal concept. Not affiliated with Formula 1 or Scuderia Ferrari." },
    ],
    nextUp: "The pit cycle: laps 16 to 23, where Carlos takes the lead on old wets and Ferrari lose it in the pit lane.",
  },
  {
    slug:    "monaco-2022-ep-03-pit-cycle",
    kind:    "episode",
    series:  "monaco-2022",
    number:  3,
    title:   "The pit cycle",
    date:    "2026-11-01",
    summary: "Eight laps, one double stack, one lapped Williams. How Carlos went from leading Monaco to second.",
    tags:    ["F1", "Interface motion", "Strategy"],
    thumb:   {
      image: "/side-quests/monaco-2022/thumbs/ep03-pit-cycle-thumb.jpg",
      video: "/side-quests/monaco-2022/thumbs/ep03-pit-cycle-thumb.mp4",
    },
    body: [
      { type: "p", text: "This is the episode I've been building towards. In eight laps, Carlos goes from leading the Monaco Grand Prix to second place, and he never gets the lead back. Nothing broke and nobody crashed. It happened in the pit lane, and on one slow out-lap." },
      { type: "embed", src: "/side-quests/monaco-2022/play/ep03-pit-cycle.html", title: "The pit cycle, Monaco 2022 episode 3", height: 1000, caption: "Tap any line in the pit wall log to jump to that moment." },
      { type: "h2", text: "Laps 16 to 18: the track dries" },
      { type: "p", text: "Pérez is first of the front runners to switch from full wets to intermediates, on lap 16. Charles follows on lap 18 and comes out third: Pérez has jumped him. Carlos stays out on his wets." },
      { type: "h2", text: "Laps 19 and 20: Carlos leads Monaco" },
      { type: "p", text: "For two laps, Carlos leads the race. But wets on a drying track are slow. Pérez's lap 18 on intermediates was a 1:25.2. Carlos's was a 1:32.0. His lead melts: 11.6 seconds after lap 18, 6.9 after lap 19, 4.0 after lap 20." },
      { type: "h2", text: "Lap 21: the double stack" },
      { type: "p", text: "Ferrari bring both cars in on the same lap. Carlos goes from wets straight to hards, skipping intermediates completely, in 24.6 seconds through the pit lane. Charles arrives 3.1 seconds behind him, while the box is still occupied. He waits. His stop takes 28.0 seconds, and about 3.4 of them are spent queuing behind his teammate." },
      { type: "p", text: "The pit lane panel shows this as it happens, with a state the broadcast doesn't have: QUEUE. His timer keeps running while he isn't moving." },
      { type: "h2", text: "Still lap 21: the out-lap" },
      { type: "p", text: "Carlos rejoins right behind Latifi, a lapped Williams. On cold hard tyres, on the tightest track of the year, he spends about 40 seconds of his out-lap stuck behind him. Race control waves blue flags at Latifi three times on that lap. All three are in the log." },
      { type: "p", text: "Latifi got no penalty. The stewards didn't even look at it. That same weekend, Ferrari was fined €25,000 for Carlos holding up a car in practice." },
      { type: "p", text: "My honest reaction to this lap, every time I watch it:" },
      { type: "img", src: "/side-quests/monaco-2022/ep03-aaaah-sticker.png", alt: "A white cartoon blob screaming with its mouth wide open, pulling its hair out with both hands.", size: "small" },
      { type: "h2", text: "Lap 22: Red Bull's turn" },
      { type: "p", text: "Pérez pits a lap later, with a 20.7 second lead over Carlos. The stop costs him about 18.5 seconds, and he rejoins 2.2 seconds ahead. His time in the pit lane is 24.6 seconds, exactly the same as Carlos's. Red Bull didn't win this in the pit lane. They won it with one more fast lap on intermediates, while Carlos was stuck behind Latifi." },
      { type: "p", text: "Red Bull double stacked too. Verstappen came in 3.7 seconds behind Pérez and lost about 2.3 seconds waiting. He still rejoined about a second ahead of Charles. On these numbers, Ferrari's double stack cost Charles third place." },
      { type: "quote", text: "On lap 19, Carlos led the Monaco Grand Prix. By lap 23 he was second, and he finished there, 1.154 seconds behind." },
      { type: "h2", text: "Lap 23: the order that never changes" },
      { type: "p", text: "Pérez, Carlos, Verstappen, Charles. From here to the chequered flag, through a crash, a red flag and a restart, nobody in the top four changes places." },
      { type: "h2", text: "What I designed for this" },
      { type: "p", text: "In episode zero I wrote about six broadcast frames from these laps. Every piece of the story was on screen, and nothing connected them. This prototype is my answer:" },
      { type: "list", items: [
        "Pit wall cards that say what's about to happen: who is about to queue, who is about to jump whom, and by how much. They're my reading of the data, not real team radio.",
        "A pit lane panel with the states the broadcast doesn't show, like QUEUE.",
        "Auto speed: 10× between moments, slowing to 1.5× for the double stack and 2× for Pérez's stop. The chip in the corner always shows the current speed.",
        "An auto camera that zooms into the pit lane for both stops, then follows Carlos while he's stuck behind Latifi.",
        "A pit wall log you can tap to jump to any moment. In Calm mode, the whole story reads as plain text there.",
      ] },
      { type: "p", text: "Personal concept. Not affiliated with Formula 1 or Scuderia Ferrari." },
    ],
    nextUp: "The red flag: Schumacher's crash, a 16 minute stoppage, and the one moment Ferrari could change something without losing a place.",
  },
  {
    slug:    "in-car-drive-simulator",
    kind:    "drop",
    title:   "A cloud drive for the car",
    date:    "2026-10-27",
    summary: "One car screen, two modes. Shift into D and the same app turns listen-only, live.",
    tags:    ["Automotive", "Interface motion", "Voice"],
    thumb:   { image: "/side-quests/in-car-drive/thumbs/in-car-drive-thumb.jpg" },
    body: [
      { type: "p", text: "In my MS, I designed Google Drive for a smart TV and a car's center screen. It stayed at wireframes. This drop is the car half, rebuilt in code, so you can actually shift gears and watch it change." },
      { type: "link", href: "https://in-car-drive-simulator.vercel.app", label: "Try the simulator" },
      { type: "img", src: "/side-quests/in-car-drive/sim-cabin-parked.jpg", alt: "A drawn car cabin at dusk with a center screen on the dashboard showing a file app: car documents and work files with previews. Simulator controls below set gear to P.", caption: "Parked: the full app, with previews of car papers and work files." },
      { type: "h2", text: "One screen, two modes" },
      { type: "p", text: "Parked, it's a normal file app. Browse, preview, play a slideshow, read a document aloud. In drive, it only lets you do what's safe with your eyes on the road: tap a file and listen to it." },
      { type: "p", text: "The switch is the gear, not the speed. NHTSA counts stopping at a red light as driving unless the car is in Park, so the screen never relaxes at a light." },
      { type: "img", src: "/side-quests/in-car-drive/sim-cabin-driving.jpg", alt: "The same cabin in D at 40 km/h. The road's lane lines are moving and the screen shows four large listen tiles, with the remaining files in a small row marked available when parked.", caption: "Shift into D: the files you can listen to become big targets, and everything else waits for Park." },
      { type: "h2", text: "What changed from my wireframes" },
      { type: "list", items: [
        "Regroup, don't cover up. My 2025 wireframes put a \"you can't open this\" overlay on each blocked file. Now the usable files grow, the rest shrink into one quiet row, and the tiles glide to their new places.",
        "No document text while driving. My wireframes showed the document one line at a time. Those lines move with the speech, not the driver, and NHTSA recommends locking out text that scrolls at a pace you don't control. So driving is audio only.",
        "Locked things still answer. Tap a file that needs Park and it tells you why, instead of doing nothing.",
        "It keeps your place. A file you had open when you shifted into D comes back when you shift to P.",
      ] },
      { type: "img", src: "/side-quests/in-car-drive/sim-driving-player.jpg", alt: "The center screen in Driving mode reading a document aloud: a green sound wave, Section 1 of 6, the note text appears when parked, and three large playback buttons.", caption: "Reading aloud while driving: a section count and big buttons, no text to read." },
      { type: "h2", text: "Voice and bad signal" },
      { type: "list", items: [
        "Ask for a file. Voice search uses the browser's speech recognition. While driving it shows that it's listening, but not the words, because Android Automotive restricts showing transcribed speech on the move.",
        "No connection. Files saved to the car still play and move to the top. Anything that needs a signal says so.",
        "Didn't catch that. Voice offers Try again, and example phrases when the microphone isn't available.",
      ] },
      { type: "h2", text: "Honest numbers" },
      { type: "p", text: "By my count, every driving task takes one tap and one or two glances of about 1.5 seconds each, inside NHTSA's 2 second glance and 12 second task limits. These are my estimates from the flows, not measured with drivers. Testing them is the next step." },
      { type: "p", text: "Concept, not affiliated with Google. Sample files only." },
    ],
  },
  {
    slug:    "monaco-2022-ep-04-red-flag",
    kind:    "episode",
    series:  "monaco-2022",
    number:  4,
    title:   "The red flag",
    date:    "2026-11-07",
    summary: "The race stops for 16 minutes, every team gets a free set of tyres, and Rosso gets its first say.",
    tags:    ["F1", "Interface motion", "AI strategist"],
    thumb:   {
      image: "/side-quests/monaco-2022/thumbs/ep04-red-flag-thumb.jpg",
      video: "/side-quests/monaco-2022/thumbs/ep04-red-flag-thumb.mp4",
    },
    body: [
      { type: "p", text: "Lap 26. Mick Schumacher crashes at the exit of the Swimming Pool. Double yellows, a Virtual Safety Car, then the real Safety Car. On lap 30, race control stops the race completely, for 16 minutes." },
      { type: "p", text: "A red flag changes the one rule that matters most in this race: every team can change tyres for free. No pit stop, no time lost. Whatever you pick, you keep your place." },
      { type: "embed", src: "/side-quests/monaco-2022/play/ep04-red-flag.html", title: "The red flag, Monaco 2022 episode 4", height: 1100, caption: "Press Jump to red flag to skip straight to the stoppage." },
      { type: "h2", text: "The free tyre change" },
      { type: "p", text: "Both Red Bulls switched to new mediums. Their hards had done 8 laps. Both Ferraris kept the hards they were already on, with 9 laps on them. In episode zero I wrote about how FastF1 got this wrong and Pirelli got it right. This is the episode where it matters." },
      { type: "p", text: "When the Safety Car came in, Carlos was 0.7 seconds behind Pérez. On the first green lap, Pérez did a 1:23.4 on new mediums. Carlos did a 1:23.8 on his old hards. The gap grew to 1.0 second, and the four of them finished in the same order: Pérez, Carlos, Verstappen, Charles." },
      { type: "h2", text: "Rosso's first say" },
      { type: "p", text: "This is where Rosso joins the pit wall: a scripted AI strategist, named for the red the whole series uses. Its job is to find a Ferrari 1-2 with Carlos winning. It only knows what the pit wall knew on lap 30, and it's allowed to say no." },
      { type: "p", text: "It lays out what's fixed (the order, a rolling restart), what's free (tyres), what a 1-2 would need (two passes on track, at Monaco) and the pace (nobody clearly faster on hards). Then it gives three options:" },
      { type: "list", items: [
        "A, our call on the day: keep the hards. Safe to the end, but the weakest tyre in the top four at the restart.",
        "B, what Red Bull did: new mediums for both. Same tyre, same pace, so Pérez and Verstappen stay in front.",
        "C, Rosso's pick: mediums for Carlos only. One real attack on Pérez on the restart lap. Charles keeps the hards, because he needs a Verstappen mistake on any tyre.",
      ] },
      { type: "quote", text: "No. I can't find a 1-2 from here." },
      { type: "p", text: "That's Rosso's verdict. The order was decided on laps 21 and 22. The most lap 30 could buy was one attack on Pérez, and at Monaco that probably isn't enough. I wanted a strategist that tells you the truth, not what you want to hear." },
      { type: "h2", text: "Hindsight, clearly labelled" },
      { type: "p", text: "Once the replay reaches lap 33, a hindsight section opens under Rosso, marked as what happened after the call: the first green lap, and a chart of the gap from Carlos to Pérez all the way to the flag. Between laps 50 and 55, Pérez's lap times drift up and Carlos takes 2.9 seconds out of him, from 3.7 down to 0.7. He never gets close enough to pass." },
      { type: "h2", text: "Designing a race that stops" },
      { type: "list", items: [
        "Compressing the stoppage. The race stood still for 965.9 seconds. Auto speed runs it at 20×, a red clock keeps the real time, and the scrubber shades the stoppage so you can see how long it was.",
        "A frozen tower. During the red flag every car shows STOPPED and the order holds, because nobody can gain or lose a place.",
        "The tyre reveal. When each team fitted its tyres isn't in the data, so the tower changes each car's tyre the moment it leaves the pit lane. That's also when the rivals found out.",
        "Calm mode: no camera moves, trails or pop-up cards, and Rosso reads as plain text.",
      ] },
      { type: "p", text: "Personal concept. Not affiliated with Formula 1 or Scuderia Ferrari." },
    ],
    nextUp: "What if the pit wall let the AI act? Rosso goes from giving advice to taking actions, on the laps where Ferrari lost the lead.",
  },
  {
    slug:    "monaco-2022-ep-05-pit-wall-agent",
    kind:    "episode",
    series:  "monaco-2022",
    number:  5,
    title:   "What if the pit wall let the AI act?",
    date:    "2026-11-08",
    summary: "The same eight laps as episode 3, but Rosso works for you. It watches, changes the view and makes calls. You decide how much it's allowed to do.",
    tags:    ["F1", "AI agents", "Interaction design"],
    thumb:   {
      image: "/side-quests/monaco-2022/thumbs/ep05-pit-wall-agent-thumb.jpg",
      video: "/side-quests/monaco-2022/thumbs/ep05-pit-wall-agent-thumb.mp4",
    },
    body: [
      { type: "p", text: "Episode 3 was the pit cycle as it happened: Carlos leading on wets, the double stack, Latifi. This episode replays the exact same eight laps, but you're on the Ferrari pit wall and Rosso works for you. Not as a chatbot you ask questions. As an agent that watches, decides and acts." },
      { type: "p", text: "The race never changes. The cars do exactly what they did on the day. Rosso controls the view and makes calls, and every call is checked against what really happened." },
      { type: "embed", src: "/side-quests/monaco-2022/play/ep05-pit-wall-agent.html", title: "Pit wall agent, Monaco 2022 episode 5", height: 1000, caption: "Built for a laptop. Strategists don't make race calls from their phones." },
      { type: "h2", text: "How much is it allowed to do?" },
      { type: "p", text: "That's the real design question with any AI agent, so it's a dial:" },
      { type: "list", items: [
        "Suggest: Rosso never touches anything. It only tells you what it would do.",
        "Ask first: it changes the view by itself, with an undo, but pauses the race and waits for you before any race call. Approve with A, reject with R.",
        "Act on its own: it does both, with a few seconds to undo.",
      ] },
      { type: "p", text: "Risk decides what it asks about. Moving the camera is cheap, so it just does it. A race call isn't, so it asks. And your settings always win: pick a camera yourself and Rosso stops moving it. Press Stop Rosso and it does nothing else, but its activity trail keeps everything it already did." },
      { type: "h2", text: "Its calls, checked against the day" },
      { type: "list", items: [
        "Keep Carlos out, skip inters, go straight to slicks. Same as the day. Medium confidence.",
        "Don't double stack. Different from the day. Medium confidence. Red Bull double stacked too, a lap later.",
        "Ask race control to show Latifi blue flags. Same as the day. High confidence.",
        "Prediction: Pérez rejoins ahead of Carlos. Right, by 2.2 seconds. High confidence.",
      ] },
      { type: "h2", text: "Whose confidence?" },
      { type: "p", text: "At first the labels just said high, medium or low, and I had to stop and ask: whose confidence? Mine, or the agent's? So now every label says Rosso's confidence, and the human never rates anything. You approve or reject." },
      { type: "p", text: "Rosso follows a fixed rule, written once at the bottom of the page so you never have to read it twice. High means the call follows directly from numbers already measured. Medium means it depends on something that can't be measured yet. Low means an educated guess." },
      { type: "h2", text: "One screen, no scrolling" },
      { type: "p", text: "My first version stacked everything down the page. Then it hit me: a strategist can't scroll up and down to find the cars. By the time you've scrolled, they're somewhere else. So the tower, the map and Rosso's panel sit side by side on one screen, Rosso's activity scrolls inside its own panel, and Approve and Reject sit right on the map, where your eyes already are." },
      { type: "p", text: "I also took out the function calls. My early agent showed lines like pitwall.call(simulated). A strategist doesn't care which function an AI called. They care what it noticed and what it decided." },
      { type: "p", text: "Personal concept. Not affiliated with Formula 1 or Scuderia Ferrari." },
    ],
    nextUp: "The debrief: the whole race on one screen, for after the chequered flag.",
  },
  {
    slug:    "monaco-2022-ep-06-debrief",
    kind:    "episode",
    series:  "monaco-2022",
    number:  6,
    title:   "The debrief",
    date:    "2026-11-21",
    summary: "The whole race on one screen, after the flag. Every Ferrari call next to what it cost, and Rosso's final answer.",
    tags:    ["F1", "Data visualisation", "Dashboards"],
    thumb:   {
      image: "/side-quests/monaco-2022/thumbs/ep06-debrief-thumb.jpg",
      video: "/side-quests/monaco-2022/thumbs/ep06-debrief-thumb.mp4",
    },
    body: [
      { type: "p", text: "Five episodes of split seconds. This one is for after the chequered flag, when the pit wall sits down and asks what actually happened. It's the whole race on one screen, from the real data." },
      { type: "embed", src: "/side-quests/monaco-2022/play/ep06-debrief.html", title: "The debrief, Monaco 2022 episode 6", height: 1150, caption: "Point at any lap and every chart follows." },
      { type: "h2", text: "One cursor for everything" },
      { type: "p", text: "Every chart on the page shares the same lap. Point at lap 21 in the gap chart, and the tyre strips, the Carlos vs Pérez bars and the readout all jump to lap 21 too. A debrief is about cause and effect, so cause and effect should sit side by side." },
      { type: "h2", text: "What the charts say" },
      { type: "list", items: [
        "The race in gaps: seconds behind the leader for both Ferraris and both Red Bulls, every lap. The spikes are pit stops. From lap 23, the order never changes again.",
        "Carlos vs Pérez: one bar per lap, red above the line when Carlos is ahead, blue below when Pérez is. After lap 21 there isn't a single red bar.",
        "Tyres: who ran what, and when, with the red flag drawn through it. The decision shows at a glance: Red Bull's last stint is yellow, Ferrari's is white.",
        "The four calls: our calls on the day, what each one cost in seconds, and what Rosso said at the time.",
      ] },
      { type: "h2", text: "Rosso's final answer" },
      { type: "quote", text: "Could it have been a 1-2? Not after lap 22." },
      { type: "p", text: "From lap 23 to the flag, the top four never changed places. The race was decided in the pit cycle, and every call after that only changed the gaps. That's the answer to the question this whole series started with." },
      { type: "h2", text: "Built to be read" },
      { type: "p", text: "The race episodes are designed for split seconds: one screen, no scrolling, nothing to read twice. A debrief is the opposite. It happens after the race, sitting down, so it can hold more and ask you to read. It still fits a laptop screen, but it trades speed for detail." },
      { type: "list", items: [
        "Colour is never alone. Ferrari is red and Red Bull is blue, but every line also has a name, and teammates are solid or dashed.",
        "Every number is also in a table, one click away, for anyone who'd rather not read charts.",
        "Arrow keys move through the laps, for anyone not using a mouse.",
      ] },
      { type: "p", text: "Personal concept. Not affiliated with Formula 1 or Scuderia Ferrari." },
    ],
    nextUp: "The ghost car: one what-if, built only from real pit lane and lap times. What if Ferrari hadn't double stacked?",
  },
  {
    slug:    "monaco-2022-ep-07-ghost-car",
    kind:    "episode",
    series:  "monaco-2022",
    number:  7,
    title:   "The ghost car",
    date:    "2026-11-29",
    summary: "What if Ferrari hadn't double stacked? A ghost Charles, built only from real data, takes Rosso's advice.",
    tags:    ["F1", "What-if", "Data"],
    thumb:   {
      image: "/side-quests/monaco-2022/thumbs/ep07-ghost-car-thumb.jpg",
      video: "/side-quests/monaco-2022/thumbs/ep07-ghost-car-thumb.mp4",
    },
    body: [
      { type: "p", text: "In episode 5, Rosso made one call that was different from the day: don't double stack. Box Carlos at the end of lap 21, Charles a lap later. This episode tests it. The ghost is Charles on Rosso's plan. Every other car does exactly what it did on the day." },
      { type: "embed", src: "/side-quests/monaco-2022/play/ep07-ghost-car.html", title: "The ghost car, Monaco 2022 episode 7", height: 1000, caption: "The ghost is the hollow red car. The box in the corner compares it with the real Charles." },
      { type: "h2", text: "How the ghost is built" },
      { type: "p", text: "I didn't want to invent a single number, so the ghost is stitched together from real ones:" },
      { type: "list", items: [
        "Up to lap 21, it's the real Charles.",
        "Lap 21: it repeats his real lap 20 on inters, a 1:28.2. The track was drying, so if anything that's slow.",
        "Lap 22: his real in-lap and pit stop, minus the 3.4 seconds he spent queuing behind Carlos. That makes it a 24.6 second stop, the same as Carlos's.",
        "After the stop: Verstappen's real laps on new hards, from the same pit lane at the same moment. Same tyres, same track.",
        "And one rule: nobody passes at Monaco, so the ghost never passes a real car. If it catches one, it waits.",
      ] },
      { type: "h2", text: "What happens" },
      { type: "p", text: "The ghost pits at the end of lap 22, 1.9 seconds ahead of Verstappen, on the same lap as both Red Bulls. Ferrari's box is free. Red Bull's isn't: Verstappen queues behind Pérez and spends 26.9 seconds in the pit lane." },
      { type: "p", text: "The ghost rejoins 4.1 seconds ahead of Verstappen, and level with Carlos, 0.3 seconds ahead on paper. The car already on track has the line into Sainte Dévote, so I've put Charles just behind him." },
      { type: "quote", text: "On the day: P4. The ghost: P3." },
      { type: "p", text: "Ferrari P2 and P3 instead of P2 and P4. Pérez still comes out ahead of both Ferraris, so it's still not a 1-2. Rosso was right about the double stack, and right that it wouldn't have won the race." },
      { type: "h2", text: "What the ghost can't know" },
      { type: "list", items: [
        "What Red Bull would have done. With Charles still out on lap 22, they might have pitted Verstappen a lap earlier. That's the biggest thing a ghost can't model.",
        "Whether Charles's inters would have lasted. Pérez's lasted six laps, and the ghost's only need four, so probably. But it's still a guess.",
        "Who really wins the side by side at pit exit. I gave it to Carlos because he was already on track.",
      ] },
      { type: "p", text: "That's why it's a ghost, drawn hollow, and not a race result." },
      { type: "p", text: "Personal concept. Not affiliated with Formula 1 or Scuderia Ferrari." },
    ],
    nextUp: "The finale: the whole race, stitched together, from the rain delay to the flag.",
  },  {
    slug:    "monaco-2022-ep-08-finale",
    kind:    "episode",
    series:  "monaco-2022",
    number:  8,
    title:   "Start to finish",
    date:    "2026-12-06",
    summary: "The finale. The whole of Monaco 2022 in one replay, from the rain delay to the chequered flag, with every call from the series along the way.",
    tags:    ["F1", "Motion", "Data"],
    thumb:   {
      image: "/side-quests/monaco-2022/thumbs/ep08-finale-thumb.jpg",
      video: "/side-quests/monaco-2022/thumbs/ep08-finale-thumb.mp4",
    },
    draft:   true, // remove this line on Sat Dec 6
    body: [
      { type: "p", text: "Seven episodes took Monaco 2022 apart one moment at a time. This one puts it back together: the whole race in one replay, about six minutes long, from the rain delay to the chequered flag." },
      { type: "embed", src: "/side-quests/monaco-2022/play/ep08-finale.html", title: "Start to finish, Monaco 2022 episode 8", height: 1150, caption: "Pick a chapter to jump to it. Turn the ghost on to see Charles without the double stack." },
      { type: "h2", text: "Eight chapters" },
      { type: "list", items: [
        "The rain delay: an hour and five minutes of waiting, told by the real race control messages.",
        "The rolling start, behind the Safety Car, on full wets.",
        "Charles leads, with Carlos second, while the track dries.",
        "The pit cycle: inters, then slicks, the double stack, and Carlos stuck behind Latifi. This is where the race was decided.",
        "Schumacher's crash, and the red flag. Red Bull fit new mediums. Ferrari keep their hards.",
        "The restart, behind the Safety Car again.",
        "The chase: Carlos gets within half a second of Pérez, and never closer.",
        "The flag, on lap 64 of 77, when the two-hour limit runs out.",
      ] },
      { type: "p", text: "Five of the chapters link to the episode that tells them in detail." },
      { type: "h2", text: "Why the speed changes" },
      { type: "p", text: "Watching the real race takes two hours. This takes six minutes, so it can't play at one speed. It slows down for the laps that decided the race, down to 3 times real speed for the double stack. It speeds up for the long laps in between, and runs at 120 times for the 16 minutes the cars sat in the pit lane under the red flag. The chip in the corner always shows the current speed." },
      { type: "h2", text: "So, could it have been a Ferrari 1-2?" },
      { type: "p", text: "That was the question at the start of the series. After seven episodes, my answer is the same as Rosso's:" },
      { type: "quote", text: "Not after lap 22." },
      { type: "p", text: "From lap 24 to the flag, nobody in the top four changed places. Pérez won by 1.154 seconds. Carlos was second, Verstappen third, Charles fourth. Ferrari lost the race in the pit cycle, and every call after that only changed the gaps. The ghost from episode 7 shows the best case: Charles on Rosso's plan finishes third, not second, and still behind Pérez." },
      { type: "h2", text: "What I learned" },
      { type: "list", items: [
        "Real data is never as clean as it looks. Lap 30 in the timing data lasts more than 20 minutes, because it includes the red flag, so I had to work out race progress from the cars' positions instead.",
        "Slow is where the story is. Every episode got better when I found the 10 seconds that mattered and slowed them down.",
        "A strategist you can argue with is more interesting than one that's always right. Rosso disagreed with Ferrari twice. The one call I could test helped, but not enough.",
      ] },
      { type: "p", text: "Thanks for following along. Personal concept. Not affiliated with Formula\u00a01 or Scuderia\u00a0Ferrari." },
      { type: "car" },
    ],
  },
];

// ─── What keeps me up at night (standing page) ─────────────────────────────
export const QUESTIONS: Question[] = [
  {
    id:      "b2b-empathy",
    text:    "As a B2B designer, how do I empathize with users who are just another business I know nothing about? Say I'm designing for Caterpillar, with no idea how their employees work and barely any direct access to them.",
    addedOn: "2026-10-15",
  },
  {
    id:      "ai-empathy",
    text:    "Are we losing empathy as we move towards designing with AI?",
    addedOn: "2026-10-15",
  },
  {
    id:      "seniors-juniors",
    text:    "Are we, as senior designers, too harsh on junior designers instead of mentoring them, even though we were once in their place?",
    addedOn: "2026-10-15",
  },
  {
    id:      "candy-cindy",
    text:    "Why is candy pronounced \"kandy\" but Cindy pronounced \"sindy\"?",
    addedOn: "2026-10-15",
  },
  {
    id:      "rendezvous",
    text:    "Why did we have to borrow \"rendezvous\" from French? How do we not have our own English word for it?",
    addedOn: "2026-10-15",
  },
];

// ─── Helpers ────────────────────────────────────────────────────────────────
const visible = <T extends { draft?: boolean }>(items: T[]) =>
  items.filter((i) => SHOW_DRAFTS || !i.draft);

export function getSeries(slug?: string): Series | undefined {
  if (!slug) return undefined;
  return visible(SERIES).find((s) => s.slug === slug);
}

export function getCurrentSeries(): Series | undefined {
  return visible(SERIES).find((s) => s.status === "running");
}

/** All series, running ones first. */
export function getAllSeries(): Series[] {
  return visible(SERIES).sort((a, b) => (a.status === b.status ? 0 : a.status === "running" ? -1 : 1));
}

/** One series' episodes in story order (Ep 00 first). */
export function getSeriesEpisodes(slug: string): Episode[] {
  return getEpisodes()
    .filter((e) => e.series === slug)
    .sort((a, b) => (a.number ?? 0) - (b.number ?? 0));
}

/** One-off drops that don't belong to a series, newest first. */
export function getDrops(): Episode[] {
  return getEpisodes().filter((e) => e.kind === "drop");
}

/** Newest first. */
export function getEpisodes(): Episode[] {
  return visible(EPISODES).sort((a, b) => b.date.localeCompare(a.date));
}

export function getEpisode(slug: string): Episode | undefined {
  return getEpisodes().find((e) => e.slug === slug);
}

/** Previous and next episode in the same series, by episode number. */
export function getSeriesNeighbours(ep: Episode) {
  if (!ep.series) return { prev: undefined, next: undefined };
  const inSeries = getEpisodes()
    .filter((e) => e.series === ep.series)
    .sort((a, b) => (a.number ?? 0) - (b.number ?? 0));
  const i = inSeries.findIndex((e) => e.slug === ep.slug);
  return { prev: inSeries[i - 1], next: inSeries[i + 1] };
}

export function episodeLabel(ep: Episode): string {
  if (ep.kind === "drop") return "Drop";
  return ep.number !== undefined ? `Ep ${String(ep.number).padStart(2, "0")}` : "Episode";
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
  });
}
