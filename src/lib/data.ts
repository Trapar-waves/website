import { templates, workflowFor } from '../data/templates';
import { fetchGitHubStats, fetchWorkflowStatus } from './github';
import { fetchNpmDownloads, fetchNpmVersion } from './npm';
import type { Template } from '../types/template';

export type TemplateWithData = Template;

export interface HeroStats {
  totalTemplates: number;
  totalStars: number;
  totalDownloads: number;
}

function buildStatus(conclusion: string | null | undefined): Template['buildStatus'] {
  if (conclusion === 'success') return 'passing';
  if (conclusion === 'failure') return 'failing';
  if (conclusion == null) return undefined;
  return 'unknown';
}

async function loadTemplatesWithData(): Promise<TemplateWithData[]> {
  return Promise.all(
    templates.map(async (template) => {
      const workflow = workflowFor(template);
      const [githubStats, npmStats, npmVersion, workflowStatus] = await Promise.all([
        fetchGitHubStats(template.githubRepo),
        fetchNpmDownloads(template.npmPackage),
        fetchNpmVersion(template.npmPackage),
        workflow ? fetchWorkflowStatus(template.githubRepo, workflow) : Promise.resolve(null),
      ]);

      return {
        ...template,
        githubStars: githubStats?.stars,
        npmDownloads: npmStats?.downloads,
        updatedAt: githubStats?.updatedAt,
        npmVersion: npmVersion ?? undefined,
        buildStatus: buildStatus(workflowStatus?.conclusion),
      };
    }),
  );
}

let cached: Promise<TemplateWithData[]> | undefined;

/**
 * Fetch GitHub/npm data for all templates at build time. Any failed request
 * leaves its fields undefined instead of failing the build. The result is
 * memoized because every page renders from the same build process (and the
 * unauthenticated GitHub API allows 60 requests per hour).
 */
export function fetchTemplatesWithData(): Promise<TemplateWithData[]> {
  cached ??= loadTemplatesWithData();
  return cached;
}

/**
 * Calculate aggregate stats for the Hero section.
 */
export function calculateHeroStats(templatesWithData: TemplateWithData[]): HeroStats {
  return {
    totalTemplates: templates.length,
    totalStars: templatesWithData.reduce((sum, t) => sum + (t.githubStars ?? 0), 0),
    totalDownloads: templatesWithData.reduce((sum, t) => sum + (t.npmDownloads ?? 0), 0),
  };
}
