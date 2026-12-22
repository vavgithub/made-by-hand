const EM_DASH = /\s*(?:\u2014|&mdash;|&#8212;|&#x2014;)\s*/gi;

export function displayTitle(value: string): string {
  return value.replace(EM_DASH, ": ").replace(/\s{2,}/g, " ").trim();
}

export function displayCopy(value: string): string {
  return value.replace(EM_DASH, ", ").replace(/\s{2,}/g, " ").trim();
}

export function displayHtml(value: string): string {
  return value.replace(EM_DASH, ", ");
}
