# Git Basics

## 1. What is Git?

Git is a free and open-source distributed version control system used to track changes in source code and manage project history.

It allows developers to work on projects, maintain different versions, and collaborate efficiently.

## 2. Important Features of Git

- Version Control: Tracks changes made to files.
- Branching: Allows developers to work on separate features.
- Merging: Combines changes from different branches.
- Distributed System: Every developer can have a complete copy of the repository.
- History Tracking: Maintains a record of commits.

## 3. What is a Repository?

A repository is a storage location where Git tracks project files and their changes.

There are two main types:

- Local Repository: Stored on your computer.
- Remote Repository: Hosted on platforms such as GitHub.

## 4. Basic Git Commands

### Configure Git

Set your username:

```bash
git config --global user.name "Your Name"
```

Set your email:

```bash
git config --global user.email "your-email@example.com"
```

Check configuration:

```bash
git config --list
```

### Initialize a Repository

```bash
git init
```

Initializes Git in the current project directory.

### Check Repository Status

```bash
git status
```

Displays modified, staged, and untracked files.

### Add Files to Staging Area

Add a specific file:

```bash
git add index.html
```

Add all changes:

```bash
git add .
```

### Commit Changes

```bash
git commit -m "Initial commit"
```

Saves staged changes with a descriptive message.

### View Commit History

```bash
git log
```

Displays the commit history.

For a compact history:

```bash
git log --oneline
```

## 5. Understanding the Git Workflow

Git uses three important areas:

1. Working Directory – Where files are created or modified.
2. Staging Area – Where selected changes are prepared for a commit.
3. Local Repository – Where committed changes are stored.

Basic workflow:

```bash
git status
git add .
git commit -m "Describe your changes"
```

## 6. Git vs GitHub

| Git | GitHub |
|---|---|
| Version control system | Cloud-based hosting platform |
| Works locally | Hosts remote repositories |
| Tracks file changes | Supports collaboration |
| Uses Git commands | Provides Issues and Pull Requests |

## 7. Practical Examples

### Example 1: Create a Repository

```bash
mkdir my-project
cd my-project
git init
```

### Example 2: Save Your First Commit

```bash
git add .
git commit -m "Initial project setup"
```

## Conclusion

Git helps developers track changes, maintain project history, and manage different versions of software. Learning its basic commands is the foundation of an effective Git and GitHub workflow.