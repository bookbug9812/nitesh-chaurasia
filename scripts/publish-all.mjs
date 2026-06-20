#!/usr/bin/env node

import { execFileSync } from 'node:child_process';

const rootDir = process.cwd();
const argv = new Set(process.argv.slice(2));
const dryRun = argv.has('--dry-run') || argv.has('-n');
const skipGit = argv.has('--skip-git');
const skipVercel = argv.has('--skip-vercel');

const commitMessageFlagIndex = process.argv.indexOf('--commit-message');
const commitMessageFromFlag = commitMessageFlagIndex >= 0 ? process.argv[commitMessageFlagIndex + 1] : '';
const commitMessage = commitMessageFromFlag || process.env.COMMIT_MESSAGE || 'chore: sync current code';
const githubToken = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';
const vercelToken = process.env.VERCEL_TOKEN || '';
const gitRepoVisibility = process.env.GIT_REPO_VISIBILITY || 'private';

const gitTargets = [
  { name: 'three', slug: 'bookbug9812/new-sexy-three', url: 'https://github.com/bookbug9812/new-sexy-three', branch: 'main' },
  { name: 'four', slug: 'bookbug9812/new-sexy-chat-2026', url: 'https://github.com/bookbug9812/new-sexy-chat-2026', branch: 'main' },
  { name: 'five', slug: 'bookbug9812/new_sexy_five', url: 'https://github.com/bookbug9812/new_sexy_five', branch: 'main' },
  { name: 'six', slug: 'bookbug9812/new-sexy-six', url: 'https://github.com/bookbug9812/new-sexy-six', branch: 'main' },
];

const vercelTargets = [
  { name: 'three', project: 'sexy-chat-three' },
  { name: 'four', project: 'sexy-chat-four' },
  { name: 'five', project: 'sexy-chat-five' },
  { name: 'six', project: 'sexy-chat-six' },
];

function run(command, args, options = {}) {
  const rendered = [command, ...args].join(' ');
  const redacted = rendered
    .replace(/x-access-token:[^@\s]+@/g, 'x-access-token:[REDACTED]@')
    .replace(/(--token\s+)(\S+)/g, '$1[REDACTED]');
  console.log(`\n> ${redacted}`);
  if (dryRun) {
    return '';
  }

  return execFileSync(command, args, {
    cwd: rootDir,
    stdio: 'inherit',
    env: {
      ...process.env,
      CI: process.env.CI || '1',
      ...options.env,
    },
  });
}

function capture(command, args) {
  if (dryRun) {
    return '';
  }

  return execFileSync(command, args, {
    cwd: rootDir,
    stdio: ['ignore', 'pipe', 'pipe'],
    encoding: 'utf8',
  }).trim();
}

function hasGitChanges() {
  const status = capture('git', ['status', '--porcelain']);
  return status.length > 0;
}

function getCurrentBranch() {
  const branch = capture('git', ['branch', '--show-current']);
  return branch || 'main';
}

function verifyGitTarget(target) {
  if (dryRun) {
    return;
  }

  try {
    const output = execFileSync('gh', ['repo', 'view', target.slug, '--json', 'viewerPermission,isPrivate'], {
      cwd: rootDir,
      stdio: ['ignore', 'pipe', 'pipe'],
      encoding: 'utf8',
    });
    const parsed = JSON.parse(output);
    const permission = String(parsed.viewerPermission || '').toUpperCase();
    if (!['ADMIN', 'MAINTAIN', 'WRITE'].includes(permission)) {
      throw new Error(`No write permission for ${target.url} (viewerPermission=${permission || 'unknown'})`);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (/Could not resolve to a Repository/i.test(message) || /not found/i.test(message)) {
      console.log(`- creating missing repository ${target.slug} as ${gitRepoVisibility}`);
      const createArgs = ['repo', 'create', target.slug, `--${gitRepoVisibility}`];
      run('gh', createArgs);
      return;
    }

    throw new Error(
      `Cannot verify write access for ${target.url}. ` +
        `Make sure the authenticated GitHub account can write to this repository, or provide a PAT with repo write access. ` +
        `Details: ${message}`
    );
  }
}

function withGitAuth(url) {
  if (!githubToken) {
    return url;
  }

  const match = url.match(/^https:\/\/(.+)$/);
  if (!match) {
    return url;
  }

  return `https://x-access-token:${githubToken}@${match[1]}`;
}

async function main() {
  console.log('Publish-all automation');
  console.log(`- dry run: ${dryRun}`);
  console.log(`- git targets: ${gitTargets.length}`);
  console.log(`- vercel targets: ${vercelTargets.length}`);

  const currentBranch = getCurrentBranch();
  console.log(`- current branch: ${currentBranch}`);

  if (!skipGit) {
    for (const target of gitTargets) {
      console.log(`- verifying access to ${target.name}`);
      verifyGitTarget(target);
    }

    if (hasGitChanges()) {
      console.log(`- committing local changes with message: ${commitMessage}`);
      run('git', ['add', '-A']);
      run('git', ['commit', '-m', commitMessage]);
    } else {
      console.log('- working tree is clean; no new commit created');
    }

    for (const target of gitTargets) {
      console.log(`- pushing to ${target.name}`);
      run('git', ['push', withGitAuth(target.url), `HEAD:${target.branch}`]);
    }
  }

  if (!skipVercel) {
    if (!vercelToken && !dryRun) {
      console.log('- VERCEL_TOKEN is not set; relying on existing Vercel CLI login state');
    }

    for (const target of vercelTargets) {
      console.log(`- deploying to Vercel project ${target.project}`);
      const deployArgs = ['--yes', 'vercel', '--cwd', rootDir, 'deploy', '--prod', '--yes', '--project', target.project];

      if (vercelToken) {
        deployArgs.splice(3, 0, '--token', vercelToken);
      }

      run('npx', deployArgs);
    }
  }

  console.log('\nDone.');
}

main().catch((error) => {
  console.error('\nPublish-all failed.');
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});