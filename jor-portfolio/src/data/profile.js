/**
 * Everything personal lives in this one file.
 * Replace the [placeholder] text with your own details.
 */

// Your photo: put it in src/assets (e.g. src/assets/me.jpg), then replace the
// `const photo = null;` line below with:
//   import photo from "../assets/me.jpg";
// While it's null, a placeholder silhouette is shown.
const photo = null;

export const PROFILE = {
  name: "Jordan Lee",
  tagline: "A Computer Science undergrad in SIT, Singapore. I love (mostly) anything related to computers :D",
  photo,

  // Start page typewriter: "hello there! :)" in different languages
  greetings: [
    { text: "hello there! :)", lang: "English" },
    { text: "你好！ :)", lang: "Mandarin" },
    { text: "hai! :)", lang: "Malay" },
    { text: "வணக்கம்! :)", lang: "Tamil" },
    { text: "こんにちは！ :)", lang: "Japanese" },
    { text: "안녕하세요! :)", lang: "Korean" },
    { text: "¡hola! :)", lang: "Spanish" },
    { text: "bonjour ! :)", lang: "French" },
    { text: "नमस्ते! :)", lang: "Hindi" },
    { text: "ciao! :)", lang: "Italian" },
  ],

  about: {
    // Shown in this order: introduction → personality → education
    biography: {
      introduction: [
        "[Paragraph 1: who you are, where you're based, and what you're studying or working on.]",
        "[Paragraph 2: what got you into building things, and the kind of problems you like solving.]",
        "[Paragraph 3 (optional): what you're looking for next: internships, projects, collaborations.]",
      ],
      personality: ["[Trait]", "[Trait]", "[Trait]"],
      education: [
        { qualification: "Bachelor of Science with Honours in Computing Science", school: "Singapore Institute of Technology", period: "[2026 – Present]", text: "Currently in Year 1 Trimester 2!" },
        { qualification: "Diploma in Infocomm Security Management", school: "Singapore Polytechnic", period: "[2020 – 2023]", text: "Graduated with GPA of 3.42!" },
        { qualification: "Polytechnic Foundation Program", school: "Singapore Polytechnic", period: "[2019 – 2020]", text: "Completed with GPA of 3.66!" },
        { qualification: "GCE 'N' Levels", school: "Kuo Chuan Presbyterian Secondary School", period: "[2015 – 2018]", text: "Achieved Top Scorer with EMB3 score of 5!" },
        { qualification: "PSLE", school: "Balestier Hill Primary School", period: "[2008 – 2014]", text: "Achieved PSLE score of 186!" },
      ],
    },

    // Jobs, internships, volunteering, projects…
    experiences: [
      { role: "[Role]", org: "[Company / Organisation]", period: "[Month Year – Present]", text: "[One or two lines on what you did and what came of it.]" },
      { role: "[Role]", org: "[Company / Organisation]", period: "[Month Year – Month Year]", text: "[One or two lines on what you did and what came of it.]" },
      { role: "[Role]", org: "[Company / Organisation]", period: "[Year]", text: "[One or two lines on what you did and what came of it.]" },
    ],

    // Groups show in this order. A group can hold `subgroups` instead of `items`.
    // `inProgress: true` marks a group as still being learned (bulleted, bold, underlined heading and dashed chips).
    skills: [
      {
        group: "Languages",
        subgroups: [
          { group: "Programming", items: ["[Language]", "[Language]", "[Language]", "[Language]"] },
          { group: "Natural", items: ["English", "Chinese"] },
        ],
      },
      { group: "Frameworks", items: ["[Skill]", "[Skill]", "[Skill]"] },
      { group: "Tools", items: ["[Skill]", "[Skill]", "[Skill]", "[Skill]"] },
      { group: "Administrative", items: ["[Skill]", "[Skill]", "[Skill]"] },
      { group: "Communications", items: ["[Skill]", "[Skill]", "[Skill]"] },
      { group: "Others", items: ["[Skill]", "[Skill]"] },
      { group: "In Progress!", inProgress: true, items: ["[Currently learning]", "[Currently learning]"] },
    ],

    leadership: [
      { role: "[Role]", org: "[Organisation]", period: "[Year – Year]", text: "[One line on what you led or achieved.]" },
      { role: "[Role]", org: "[Organisation]", period: "[Year – Year]", text: "[One line on what you led or achieved.]" },
      { role: "[Role]", org: "[Organisation]", period: "[Year]", text: "[One line on what you led or achieved.]" },
    ],
    awards: [
      { title: "[Award name]", issuer: "[Issuer]", year: "[Year]" },
      { title: "[Award name]", issuer: "[Issuer]", year: "[Year]" },
      { title: "[Award name]", issuer: "[Issuer]", year: "[Year]" },
    ],
  },

  github: {
    // Your GitHub username. While this is empty, the carousel shows example cards.
    username: "j0u0r",
    featured: [], // repo names to show first, e.g. ["my-best-project"]
    hidden: [], // repo names to leave out
  },

  // Extra cards for the code! → live! tab that point somewhere outside this website
  // (another site, a Telegram bot's chat, ...). They're listed together with the
  // projects found in public/live/, sorted by name.
  // e.g. { name: "My Other Project", url: "https://example.com" }
  live: [],

  connect: {
    email: "joo0u0oor@gmail.com",
    linkedin: { url: "", ready: false }, // set ready: true and add the url when your profile is done
  },

  resume: {
    ready: false, // set to true once public/resume.pdf exists; the nav item unlocks
    file: `${import.meta.env.BASE_URL}resume.pdf`, // = public/resume.pdf, works under any base path
    updated: "[Month Year]",
  },
};
