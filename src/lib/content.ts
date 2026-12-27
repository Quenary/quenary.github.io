import type { ImageMetadata } from 'astro';
import profile from '../data/profile.json';
import projects from '../data/projects.json';
import type { Locale } from '../i18n/ui';

export type Project = (typeof projects)[number];

const imageModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/projects/**/*.{png,jpg,jpeg,webp,avif}',
  { eager: true },
);

export function getProfile(locale: Locale) {
  return {
    github: profile.github,
    instagram: profile.instagram,
    support: profile.support,
    ...profile[locale],
  };
}

export function resolveProjectImage(path: string): ImageMetadata | undefined {
  return imageModules[`../assets/projects/${path}`]?.default;
}

export function getProjects(column: Project['column']) {
  return projects.filter((project) => project.column === column);
}

export function resolveProjectImages(paths: string[]): ImageMetadata[] {
  return paths.flatMap((path) => {
    const image = imageModules[`../assets/projects/${path}`]?.default;
    return image ? [image] : [];
  });
}
