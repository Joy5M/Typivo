// ==========================================
// Typivo Word Generator
// ==========================================

const WORDS = [
  "the","quick","brown","fox","jumps",
  "over","lazy","dog","typing","practice",
  "keyboard","speed","accuracy","computer","future",
  "science","memory","screen","monitor","cursor",
  "javascript","react","engine","window","smooth",
  "beautiful","professional","coding","design","developer",
  "project","lesson","performance","animation","focus",
  "language","coffee","planet","music","creative",
  "challenge","learning","progress","success","typing"
];

// Return N random words
export function generateWords(count = 60) {

  const result = [];

  for (let i = 0; i < count; i++) {

    const random =
      WORDS[Math.floor(Math.random() * WORDS.length)];

    result.push(random);

  }

  return result;

}