import { site } from "@/data/site";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Empty when no resume file is set, so callers can hide resume links. */
export const resumeHref = site.resumeFile ? `${basePath}/${site.resumeFile}` : "";

export const initials = site.name
  .split(" ")
  .map((w) => w[0])
  .join("");
