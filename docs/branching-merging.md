# Git Branching and Merging

## 1. What is a Git Branch?

A branch is an independent line of development in a Git repository.

Branches allow developers to work on new features or fix bugs without directly changing the main branch.

The default branch is commonly named `main`.

## 2. Why Use Branches?

- Work on multiple features independently.
- Keep the main branch stable.
- Experiment without affecting existing code.
- Support collaboration between developers.
- Review changes before merging.

## 3. Important Branch Commands

### View Existing Branches

```bash
git branch
```

Lists local branches.

### Create a New Branch

```bash
git branch feature-login
```

Creates a branch named `feature-login`.

### Switch to Another Branch

```bash
git switch feature-login
```

Switches to the specified branch.

### Create and Switch to a Branch

```bash
git switch -c feature-login
```

Creates a new branch and switches to it.

### Rename a Branch

```bash
git branch -m new-branch-name
```

Renames the current branch.

### Delete a Branch

```bash
git branch -d feature-login
```

Deletes a branch that has been merged.

## 4. What is Git Merging?

Merging combines changes from one branch into another branch.

For example, after completing a feature branch, its changes can be merged into `main`.

### Merge Command

First switch to the main branch:

```bash
git switch main
```

Merge the feature branch:

```bash
git merge feature-login
```

## 5. Understanding Merge Conflicts

A merge conflict occurs when Git cannot automatically combine changes from different branches.

This commonly happens when two branches modify the same part of a file.

### Steps to Resolve a Merge Conflict

1. Run the merge command.
2. Open the file containing the conflict.
3. Identify the conflicting sections.
4. Decide which changes to keep.
5. Remove the conflict markers.
6. Save the corrected file.
7. Stage the resolved file.
8. Complete the merge commit if Git requires it.

Example conflict:

```text
<<<<<<< HEAD
Welcome to the main branch
=======
Welcome to the feature branch
>>>>>>> feature-login
```

After resolving, the file might contain:

```text
Welcome to the updated project
```

Then run:

```bash
git add .
git commit -m "Resolve merge conflict"
```

## 6. Practical Example

### Step 1: Create a Feature Branch

```bash
git switch -c feature-about
```

### Step 2: Modify a Project File

Make a small change to your project.

### Step 3: Stage and Commit Changes

```bash
git add .
git commit -m "Add about section"
```

### Step 4: Switch to Main

```bash
git switch main
```

### Step 5: Merge the Feature Branch

```bash
git merge feature-about
```

## 7. Branching Workflow

```text
        main
          |
          |
      Create Branch
          |
     feature-about
          |
     Make Changes
          |
        Commit
          |
      Merge into main
          |
       Updated main
```

## Conclusion

Branching and merging are essential Git features that help developers manage independent development tasks, collaborate safely, and integrate changes into a project.