# Git Commands Cheat Sheet

A quick reference guide to commonly used Git commands.

## 1. Configuration Commands

| Command | Description |
|---|---|
| `git config --global user.name "Name"` | Set username |
| `git config --global user.email "email"` | Set email |
| `git config --list` | View configuration |

## 2. Repository Commands

| Command | Description |
|---|---|
| `git init` | Initialize a repository |
| `git clone URL` | Clone a repository |
| `git status` | Check repository status |
| `git log` | View commit history |
| `git log --oneline` | View compact commit history |

## 3. Staging and Commit Commands

| Command | Description |
|---|---|
| `git add filename` | Stage a specific file |
| `git add .` | Stage all changes |
| `git commit -m "message"` | Create a commit |
| `git commit --amend` | Modify the latest commit |
| `git restore filename` | Discard unstaged changes in a file |
| `git restore --staged filename` | Unstage a file |

## 4. Branch Commands

| Command | Description |
|---|---|
| `git branch` | List local branches |
| `git branch name` | Create a branch |
| `git switch name` | Switch branches |
| `git switch -c name` | Create and switch branches |
| `git branch -m new-name` | Rename current branch |
| `git branch -d name` | Delete a merged branch |

## 5. Merge Commands

| Command | Description |
|---|---|
| `git merge branch-name` | Merge another branch |
| `git merge --abort` | Abort a merge in progress |

## 6. Remote Repository Commands

| Command | Description |
|---|---|
| `git remote -v` | View remote connections |
| `git remote add origin URL` | Add a remote |
| `git remote remove origin` | Remove a remote |
| `git fetch` | Download remote changes |
| `git pull` | Fetch and integrate changes |
| `git push` | Upload local commits |
| `git push -u origin main` | Push and set upstream |

## 7. Comparison Commands

| Command | Description |
|---|---|
| `git diff` | View unstaged changes |
| `git diff --staged` | View staged changes |
| `git show` | Display commit details |
| `git log --graph --oneline` | View graphical commit history |

## 8. Useful Git Commands

| Command | Description |
|---|---|
| `git rm filename` | Remove a tracked file |
| `git mv old new` | Rename or move a tracked file |
| `git stash` | Temporarily save uncommitted changes |
| `git stash pop` | Restore stashed changes |
| `git tag` | List tags |
| `git tag v1.0` | Create a tag |

## 9. Common Git Workflow

```bash
git status
git add .
git commit -m "Describe your changes"
git push origin main
```

## 10. Important Notes

- Always check `git status` before committing.
- Write meaningful commit messages.
- Create branches for new features.
- Pull remote changes before starting work when appropriate.
- Review changes before merging.
- Never commit passwords, API keys, or private credentials.
- Use `.gitignore` to exclude files that should not be tracked.

## Conclusion

This cheat sheet provides commonly used Git commands for configuration, version control, branching, merging, and remote repository management.