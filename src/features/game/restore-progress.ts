import { initial, type Progress } from "./progress";

function fields(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value) ? Object.fromEntries(Object.entries(value)) : {};
}
function isAward(entry: [string,unknown]): entry is [string,number] {
  const [key,points] = entry;
  return /^(?:[a-z0-9-]+):(?:theory|quiz|code)$/.test(key) &&
    typeof points === "number" && Number.isSafeInteger(points) && points > 0 && points <= 500;
}
function isDraft(entry: [string,unknown]): entry is [string,string] {
  const [key,code] = entry;
  return /^[a-z0-9-]+$/.test(key) && typeof code === "string";
}
export function restoreProgress(value: unknown): Progress {
  const saved = fields(value);
  return {
    profile: typeof saved.profile === "string" ? saved.profile.slice(0,36) : initial.profile,
    dark: typeof saved.dark === "boolean" ? saved.dark : initial.dark,
    freeStudy: saved.freeStudy === true,
    awards: Object.fromEntries(Object.entries(fields(saved.awards)).filter(isAward)),
    drafts: Object.fromEntries(Object.entries(fields(saved.drafts)).filter(isDraft)),
    days: Array.isArray(saved.days) ? [...new Set(saved.days.filter(day=>typeof day === "string" && /^\d{4}-\d{1,2}-\d{1,2}$/.test(day)))] : [],
    history: Array.isArray(saved.history) ? saved.history.filter(row =>
      row && typeof row.id === "string" && typeof row.passed === "boolean" && typeof row.date === "string" && Number.isFinite(Date.parse(row.date))
    ).slice(0,100) : [],
  };
}