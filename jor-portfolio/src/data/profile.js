/**
 * Everything personal lives in this one file.
 * Replace the [placeholder] text with your own details.
 */

// Your photo: put it in src/assets (e.g. src/assets/me.jpg), import it like this
//   import photo from "../assets/me.jpg";
// and set `photo: photo` below. While it's null, a placeholder silhouette is shown.
const photo = null;

export const PROFILE = {
  name: "Jordan Lee",
  tagline: "[Your one-line intro: what you study or build, and what you're excited about.]",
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
    biography: [
      "[Paragraph 1: who you are, where you're based, and what you're studying or working on.]",
      "[Paragraph 2: what got you into building things, and the kind of problems you like solving.]",
      "[Paragraph 3 (optional): what you're looking for next: internships, projects, collaborations.]",
    ],

    // Jobs, internships, volunteering, projects…
    experiences: [
      { role: "[Role]", org: "[Company / Organisation]", period: "[Month Year – Present]", text: "[One or two lines on what you did and what came of it.]" },
      { role: "[Role]", org: "[Company / Organisation]", period: "[Month Year – Month Year]", text: "[One or two lines on what you did and what came of it.]" },
      { role: "[Role]", org: "[Company / Organisation]", period: "[Year]", text: "[One or two lines on what you did and what came of it.]" },
    ],

    // Groups show in this order. A group can hold `subgroups` instead of `items`.
    // `inProgress: true` gives a group the hand-written "In Progress!" style.
    skills: [
      {
        group: "Languages",
        subgroups: [
          { group: "Programming", items: ["[Language]", "[Language]", "[Language]", "[Language]"] },
          { group: "Natural", items: ["[Language]", "[Language]", "[Language]"] },
        ],
      },
      { group: "Frameworks", items: ["[Skill]", "[Skill]", "[Skill]"] },
      { group: "Tools", items: ["[Skill]", "[Skill]", "[Skill]", "[Skill]"] },
      { group: "Administrative", items: ["[Skill]", "[Skill]", "[Skill]"] },
      { group: "Communications", items: ["[Skill]", "[Skill]", "[Skill]"] },
      { group: "Personality", items: ["[Trait]", "[Trait]", "[Trait]"] },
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

  connect: {
    email: "your.email@example.com",
    linkedin: { url: "", ready: false }, // set ready: true and add the url when your profile is done
  },

  resume: {
    ready: false, // set to true once public/resume.pdf exists; the nav item unlocks
    file: `${import.meta.env.BASE_URL}resume.pdf`, // = public/resume.pdf, works under any base path
    updated: "[Month Year]",
  },
};
