interface GitHubStats {
  stars: number;
  /** ISO timestamp of the last pushed commit. */
  updatedAt: string;
}

interface WorkflowStatus {
  conclusion: string | null;
  updatedAt: string | null;
}

function githubHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    'Accept': 'application/vnd.github.v3+json',
    'User-Agent': 'trapar-waves-website',
  };

  const token = typeof process !== 'undefined' ? process.env?.GITHUB_TOKEN : undefined;
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  return headers;
}

export async function fetchGitHubStats(repo: string): Promise<GitHubStats | null> {
  try {
    const response = await fetch(`https://api.github.com/repos/Trapar-waves/${repo}`, {
      headers: githubHeaders(),
    });

    if (!response.ok) {
      console.warn(`Failed to fetch GitHub stats for ${repo}: ${response.status}`);
      return null;
    }

    const data = await response.json();

    return {
      stars: data.stargazers_count,
      updatedAt: data.pushed_at,
    };
  } catch (error) {
    console.warn(`Error fetching GitHub stats for ${repo}:`, error);
    return null;
  }
}

export async function fetchWorkflowStatus(repo: string, workflow: string): Promise<WorkflowStatus | null> {
  try {
    const response = await fetch(
      `https://api.github.com/repos/Trapar-waves/${repo}/actions/workflows/${workflow}/runs?per_page=1`,
      { headers: githubHeaders() },
    );

    if (!response.ok) {
      console.warn(`Failed to fetch workflow ${workflow} for ${repo}: ${response.status}`);
      return null;
    }

    const data = await response.json();
    const run = data.workflow_runs?.[0];

    return {
      conclusion: run?.conclusion ?? null,
      updatedAt: run?.updated_at ?? null,
    };
  } catch (error) {
    console.warn(`Error fetching workflow ${workflow} for ${repo}:`, error);
    return null;
  }
}
