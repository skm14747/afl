import enTools from "../../../../messages/en/tools.json";
import hiTools from "../../../../messages/hi/tools.json";

export type KundliCopy = typeof enTools.kundli;

export function getKundliCopy(locale: string): KundliCopy {
  if (locale === "hi") {
    return hiTools.kundli;
  }
  return enTools.kundli;
}

export function fillTemplate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}
