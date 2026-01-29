const banned = [
  "kill",
  "hate",
  "racist",
  "violence",
  "terror",
  "nazi",
  "abuse",
];

export function safe(text: string) {
  return !banned.some((w) => text.toLowerCase().includes(w));
}
