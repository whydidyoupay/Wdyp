export function problem(text) {
  const t = text.trim();
  if (!t) return "Write a reason first.";
  if ([...t].length > 180) return "Keep it to 180 characters.";
  if (/\S+@\S+\.\S+/.test(t)) return "No email addresses.";
  if (/https?:|www\.|\b[a-z0-9-]+\.(com|net|org|io|cz|ru|xyz)\b/i.test(t)) return "No links.";
  if (/(\+?\d[\s().-]?){8,}/.test(t)) return "No phone numbers.";
  return null;
}
