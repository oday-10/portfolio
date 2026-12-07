export interface Tech {
  name: string;
  slug: string;
}

export const icon = (slug: string): string => `https://cdn.simpleicons.org/${slug}/d4af37`;

export const heroStack: Array<Tech> = [
  { name: "React", slug: "react" },
  { name: "Django", slug: "django" },
  { name: "Python", slug: "python" },
  { name: "PostgreSQL", slug: "postgresql" },
  { name: "Tailwind", slug: "tailwindcss" },
];

export const backendSkills: Array<Tech> = [
  { name: "Python", slug: "python" },
  { name: "Django", slug: "django" },
  { name: "PostgreSQL", slug: "postgresql" },
  { name: "REST APIs", slug: "fastapi" },
  { name: "JWT", slug: "jsonwebtokens" },
];

export const frontendSkills: Array<Tech> = [
  { name: "React", slug: "react" },
  { name: "Tailwind", slug: "tailwindcss" },
  { name: "Git", slug: "git" },
];

export const navLinks = [
  { id: "projects", label: "المشاريع", labelEn: "Projects" },
  { id: "skills", label: "المهارات", labelEn: "Skills" },
  { id: "about", label: "عنّي", labelEn: "About" },
  { id: "contact", label: "تواصل", labelEn: "Contact" },
];
