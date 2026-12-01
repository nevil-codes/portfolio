// All site content lives in data/content.json — edit that file to change
// any text, link, project, or list on the site. This module just re-exports it.
import data from "@/data/content.json";

export const site = data.site;
export const social = data.social;
export const resumeUrl = data.resumeUrl;
export const hero = data.hero;
export const about = data.about;
export const resume = data.resume;
export const projects = data.projects;
export const stack = data.stack;
export const education = data.education;
export const certifications = data.certifications;
export const writing = data.writing;
export const showWriting = writing.posts.length > 0;

// Section numbers follow on-page order (keep in sync with app/page.js), skipping hidden sections.
const visibleSections = ["work", "now", "stack", "about", "certifications", ...(showWriting ? ["writing"] : []), "contact"];
const numberOf = (key) => String(visibleSections.indexOf(key) + 1).padStart(2, "0");
export const sections = Object.fromEntries(
  Object.entries(data.sections).map(([key, s]) => [key, { ...s, number: numberOf(key) }])
);
export const now = { ...data.now, sectionNumber: numberOf("now") };
export const languages = data.languages;
