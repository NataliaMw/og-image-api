export const DEFAULT_ACCENT = "#6366f1";

const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;

export interface OgParams {
  title: string;
  description: string;
  theme: "light" | "dark";
  accent: string;
}

export function parseOgParams(searchParams: URLSearchParams): OgParams {
  const accent = searchParams.get("accent") ?? "";
  return {
    title: searchParams.get("title") || "Hello World",
    description: searchParams.get("description") || "",
    theme: searchParams.get("theme") === "dark" ? "dark" : "light",
    accent: HEX_COLOR.test(accent) ? accent : DEFAULT_ACCENT,
  };
}
