import enTools from "../../../../messages/en/tools.json";
import idTools from "../../../../messages/id/tools.json";

export type WetonCopy = typeof enTools.weton;

export function getWetonCopy(locale: string): WetonCopy {
  if (locale === "id") {
    return idTools.weton;
  }
  return enTools.weton;
}

export function fillTemplate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}

export function localizeJodohDescription(description: string, locale: string): string {
  const [indo, english] = description.split(" — ");
  if (locale === "id") return indo ?? description;
  return english ?? description;
}
