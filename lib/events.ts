import type { ProjectSlug } from "@/lib/content";

export const OPEN_RESUME_EVENT = "portfolio:open-resume";
export const OPEN_PALETTE_EVENT = "portfolio:open-palette";
export const OPEN_PROJECT_EVENT = "portfolio:open-project";

export function openResumePreview() {
  window.dispatchEvent(new CustomEvent(OPEN_RESUME_EVENT));
}

export function openCommandPalette() {
  window.dispatchEvent(new CustomEvent(OPEN_PALETTE_EVENT));
}

export function openProjectCaseStudy(slug: ProjectSlug) {
  window.dispatchEvent(new CustomEvent(OPEN_PROJECT_EVENT, { detail: { slug } }));
}
