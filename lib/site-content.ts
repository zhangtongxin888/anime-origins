export const SITE_URL = "https://animeoriginsgame.wiki";
export const SITE_NAME = "Anime Origins Guide";
export const VERIFIED_ON = "August 15, 2026";
export const ROBLOX_URL =
  "https://www.roblox.com/games/129932912185311/Anime-Origins";

export const navItems = [
  { href: "/guides/getting-started", label: "Start Here" },
  { href: "/guides/core-gameplay-loop", label: "Core Loop" },
  { href: "/guides/progression", label: "Progression" },
  { href: "/guides/common-mistakes", label: "Mistakes" },
  { href: "/faq", label: "FAQ" },
];

export const quickStartSteps = [
  {
    number: "01",
    title: "Read the win condition",
    body: "Anime Origins is a tower-defense game: your immediate job is to stop enemy waves with a team of summoned units.",
  },
  {
    number: "02",
    title: "Build a usable first team",
    body: "Summon enough units to field a team, then learn what your current roster can do before chasing rare or unverified picks.",
  },
  {
    number: "03",
    title: "Begin with Story Mode",
    body: "Use Story Mode as your learning route. It gives each run a clear finish line while you practice wave defense and upgrades.",
  },
  {
    number: "04",
    title: "Review every failed wave",
    body: "Change one thing at a time: when you upgrade, which unit you rely on, or when you add another defender.",
  },
  {
    number: "05",
    title: "Branch out after consistency",
    body: "Once early Story runs feel controlled, test Infinite Mode, Raids, and co-op challenges instead of rushing there immediately.",
  },
];
export const coreLoop = [
  {
    title: "Summon",
    body: "Add units to your roster.",
  },
  {
    title: "Build",
    body: "Choose a team for the next challenge.",
  },
  {
    title: "Defend",
    body: "Stop waves and make upgrades during battle.",
  },
  {
    title: "Strengthen",
    body: "Upgrade, evolve, and unlock units for harder content.",
  },
];

export const progressionStages = [
  {
    phase: "Beginner",
    title: "Make early Story clears repeatable",
    body: "Learn the wave flow, identify the units you actually use, and avoid changing your whole plan after a single loss.",
    signal: "You can explain why your last run won or failed.",
  },
  {
    phase: "Building",
    title: "Improve a small core roster",
    body: "Concentrate upgrades on units that consistently help your clears. Add new units to solve a problem, not just because they are new.",
    signal: "Your team has a dependable core instead of scattered upgrades.",
  },
  {
    phase: "Expanding",
    title: "Use each mode for a purpose",
    body: "Move into Infinite Mode, Raids, or co-op when you have a goal for that run and can judge whether the team is ready.",
    signal: "You choose modes deliberately rather than entering at random.",
  },
  {
    phase: "Optimizing",
    title: "Evolve and refine with evidence",
    body: "Save expensive decisions for units you have tested. Re-check current information after updates before following a tier list or rate claim.",
    signal: "Your upgrades support a tested plan and survive balance changes.",
  },
];

export const mistakes = [
  {
    title: "Treating an unverified tier list as a rule",
    consequence:
      "Launch-week rankings can mix previews, old builds, and guesses with live-game information.",
    fix: "Test your own roster first and only trust claims that show a current, checkable source.",
    href: "/guides/getting-started#first-team",
    linkLabel: "Build your first team",
  },
  {
    title: "Upgrading everything at once",
    consequence:
      "Spreading progress across every new unit makes it difficult to identify a dependable core.",
    fix: "Improve a small group you regularly use, then expand when a stage exposes a clear weakness.",
    href: "/guides/progression#building",
    linkLabel: "See the building phase",
  },
  {
    title: "Changing the whole plan after one loss",
    consequence:
      "Large changes hide the real reason a wave broke through.",
    fix: "Adjust one decision, replay, and compare the result. Keep changes you can actually explain.",
    href: "/guides/core-gameplay-loop#review",
    linkLabel: "Use the review loop",
  },
  {
    title: "Rushing advanced modes",
    consequence:
      "Infinite Mode and Raids are confirmed modes, but entering without a stable basic plan can turn each run into guesswork.",
    fix: "Use early Story clears to learn the fundamentals, then branch out with a specific goal.",
    href: "/guides/progression#expanding",
    linkLabel: "Know when to expand",
  },
  {
    title: "Assuming every code, rate, or unit leak is real",
    consequence:
      "Unverified details can waste limited resources and become wrong after an update.",
    fix: "Check the live game or a developer-controlled source before acting on exact numbers.",
    href: "/faq#verification",
    linkLabel: "Read our verification policy",
  },
];

export const faqs = [
  {
    id: "what-is",
    question: "What is Anime Origins?",
    answer:
      "Anime Origins is a Roblox strategy and tower-defense game. Its official description says players summon units, defend against waves, upgrade and evolve their roster, and take on multiple modes.",
  },
  {
    id: "modes",
    question: "Which game modes are confirmed?",
    answer:
      "The live Roblox description names Story Mode, Infinite Mode, and Raids, plus other challenges. This guide does not invent unlock conditions that the developer has not published.",
  },
  {
    id: "start",
    question: "Where should a new player start?",
    answer:
      "We recommend Story Mode as the clearest learning route, then Infinite Mode, Raids, or co-op after your early clears become consistent. That order is a beginner recommendation, not a claimed developer requirement.",
  },
  {
    id: "multiplayer",
    question: "Can I play with friends?",
    answer:
      "Yes. The official game description explicitly supports teaming up with friends, and it says private servers are free.",
  },
  {
    id: "platforms",
    question: "Which devices are supported?",
    answer:
      "The official listing names mobile, tablet, PC, and console support.",
  },
  {
    id: "creator",
    question: "Who created Anime Origins?",
    answer:
      "The live Roblox listing attributes the game to the Roblox group Origins Project. This website is an independent guide and is not affiliated with that group or Roblox.",
  },
  {
    id: "verification",
    question: "Why are there no exact summon rates, codes, or tier claims here?",
    answer:
      "The game is changing quickly, and we did not find a current developer-controlled source that confirms those exact details. We would rather leave a gap than turn an unverified claim into advice.",
  },
];

export const glossary = [
  {
    term: "Story Mode",
    meaning:
      "A confirmed game mode and our recommended first learning route. Exact rewards and unlocks are intentionally not claimed here.",
  },
  {
    term: "Infinite Mode",
    meaning:
      "A confirmed mode built around extended wave defense. Enter when you already understand your basic team and upgrades.",
  },
  {
    term: "Raid",
    meaning:
      "A confirmed challenge type. The current public listing does not document its unlock conditions or rewards.",
  },
  {
    term: "Summon",
    meaning:
      "The confirmed system used to obtain units. Exact banners, costs, rates, and pity rules require live verification.",
  },
  {
    term: "Upgrade",
    meaning:
      "A way to strengthen units. The game description confirms upgrading but does not document every upgrade layer.",
  },
  {
    term: "Evolve",
    meaning:
      "A confirmed progression action for units. Requirements may vary and should be checked in the current game build.",
  },
];
