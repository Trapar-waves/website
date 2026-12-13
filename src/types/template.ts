export interface TemplatePreview {
  /** Site-relative screenshot path, e.g. `/previews/react-tailwind-desktop.jpeg`. */
  desktop: string;
  mobile?: string;
}

export interface Template {
  id: string;
  name: string;
  packageName: string;
  description: string;
  descriptionZh: string;
  category: 'react' | '3d' | 'vue' | 'cli' | 'llm';
  techStack: string[];
  githubRepo: string;
  npmPackage: string;
  /** Command that scaffolds this template. */
  installCommand: string;
  /** Site-relative OG image path, e.g. `/og/og-react-tailwind.png`. */
  ogImage?: string;
  /** Deployed demo for browser-runnable templates (SPAs only). */
  demoUrl?: string;
  preview?: TemplatePreview;
  githubStars?: number;
  npmDownloads?: number;
  /** ISO timestamp of the last pushed commit. */
  updatedAt?: string;
  npmVersion?: string;
  buildStatus?: 'passing' | 'failing' | 'unknown';
}
