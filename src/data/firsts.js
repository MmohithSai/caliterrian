// Real member skill unlocks. Shared by the home Hall of Firsts bento and the
// Hall of Fame page (both render HallBento from components/home/skills.jsx).
// Add a member: drop a photo + clip in public/hall-of-fame/ and add a row here.
// `video` plays muted in the card.
// Media is cached for 7 days (vercel.json): bump ?v= when a file is replaced.
export const UNLOCKS = [
  { id: "probin-muscle-up", name: "Probin", milestone: "Muscle-Up Unlocked",  img: "/hall-of-fame/probin-muscle-up.webp?v=2", video: "/hall-of-fame/probin-muscle-up.mp4?v=2", ratio: "4/5" },
  { id: "umang-back-lever", name: "Umang",  milestone: "Back Lever Unlocked", img: "/hall-of-fame/umang-back-lever.webp?v=2", video: "/hall-of-fame/umang-back-lever.mp4?v=2", ratio: "16/9" },
];
