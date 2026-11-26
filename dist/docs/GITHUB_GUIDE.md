# Publish Skyward on GitHub

The project is prepared for GitHub. An account and a repository destination are still needed to push it to your own GitHub account. The Sites source repository, if configured, is separate from GitHub. These instructions avoid overwriting its remote.

## 1. Create a repository

Install Git, sign in to your GitHub account, and create an empty repository named `weather-dashboard`. Choose the visibility your assignment requires. Leave automatic README and .gitignore creation disabled because this folder already contains those files.

## 2. Commit the project

Open a terminal in this project folder. If it is not already a Git repository, initialize it:

```sh
git init -b main
```

Check and commit:

```sh
git status
git add .
git commit -m "Build weather dashboard and document reverse engineering"
```

If there is nothing to commit, the files are already saved in the current commit. You can continue. Configure your own Git name and email if Git asks for them; do not invent an identity.

## 3. Connect your GitHub destination

Replace `YOUR_USERNAME` with your actual GitHub username. The remote is named `github` so an existing Sites `origin` is preserved.

```sh
git remote add github https://github.com/YOUR_USERNAME/weather-dashboard.git
git push -u github HEAD:main
```

If `github` already exists, inspect it with `git remote -v` and change it only when needed:

```sh
git remote set-url github https://github.com/YOUR_USERNAME/weather-dashboard.git
```

Authenticate using your approved GitHub credential manager, GitHub CLI or SSH setup. GitHub HTTPS authentication uses a token or credential helper rather than your account password. Never put credentials into source files, screenshots or remote URLs.

## 4. Future changes

After editing documentation, synchronize its public download copies. Then test and push:

```sh
npm run sync-docs
npm test
git add .
git commit -m "Describe the actual change"
git push github HEAD:main
```

Write clear English commit messages and push regularly. Confirm the changed files appear in the GitHub web interface.

## 5. Optional GitHub Pages website

The repository includes `.github/workflows/pages.yml`. It publishes the contents of `dist/` using GitHub Actions.

1. Push the source to the repository's `main` branch.
2. In GitHub, open Settings → Pages.
3. Select **GitHub Actions** as the publishing source.
4. Open Actions and manually run **Deploy weather dashboard**, or push a new commit to main.
5. Wait for the workflow to succeed, then open the URL shown in the deployment.
6. Verify city search, units and documentation downloads at that URL.

Relative asset URLs allow the app to work under a repository path. Pages availability depends on your repository visibility and GitHub plan. This is an optional route; the GitHub repository itself still satisfies source publication even if the website is hosted elsewhere.

## Common problems

| Problem | Solution |
| --- | --- |
| Permission denied / repository not found | Confirm the URL, signed-in account and write access; check your credential helper or SSH key. |
| Remote already exists | Inspect `git remote -v`; update the correct remote instead of adding a duplicate. |
| Wrong branch name | Inspect `git branch --show-current`. The push command above explicitly targets remote main. Rename the local branch only if appropriate. |
| Push rejected because the remote has commits | Fetch and inspect the remote. Merge or rebase deliberately; do not force push over unfamiliar work. |
| Changes missing on GitHub | Check `git status`, commit, and push to the intended remote and branch. |
| Pages workflow fails | Ensure Settings → Pages uses GitHub Actions and check the Actions error log. |
| Weather search unavailable | Confirm internet access and provider availability; use the labelled demo mode for recording. |

## Sources

- [GitHub: adding locally hosted code](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github)
- [GitHub Pages documentation](https://docs.github.com/en/pages)
