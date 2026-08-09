export type DiaryEntry = {
  id: string;
  /** ISO datetime */
  created_at: string;
  text: string;
  /** Origem: escrita livre ou reflexão guardada de uma conversa com a ALMA. */
  source: "diary" | "alma";
};

export const DIARY_STORAGE_KEY = "alma:diary";

const MONTHS = [
  "JAN",
  "FEV",
  "MAR",
  "ABR",
  "MAI",
  "JUN",
  "JUL",
  "AGO",
  "SET",
  "OUT",
  "NOV",
  "DEZ",
];

/** "09 AGO" */
export function formatEntryDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const day = String(date.getDate()).padStart(2, "0");
  return `${day} ${MONTHS[date.getMonth()]}`;
}

export function entryPreview(text: string, max = 68): string {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > max ? `${clean.slice(0, max)}…` : clean;
}
