---
name: install-project-skills
description: Choose skills to install in the current project's shared skills directory.
disable-model-invocation: true
---

## Catalog

| Skill | Purpose | Install command |
| --- | --- | --- |
| `impeccable` | Frontend design, critique, and polish | `npx skills add pbakaus/impeccable --skill impeccable --agent universal --yes --no-gitignore` |
| `langchain-dev-guide` | Concise LangChain, LangGraph, and Deep Agents troubleshooting guide | `npx skills add bluemeat0724/bluemeat-skills/skills-project-level/langchain-dev-guide --skill langchain-dev-guide --agent universal --yes --no-gitignore` |

## Workflow

1. Identify the intended project root from the workspace context. Use the Git root if no more specific project root is given. If the destination is ambiguous, ask the user to identify it.
2. Show the catalog with a short description per skill, the project path, and a cancel option. Ask which skills to install. Prefer built-in user-input tools exposed by the current agent runtime — e.g., `request_user_input`, `ask_user_question`, `ask_user`, `AskUserQuestion`. Use multi-select when supported, or provide a combined choice for both skills. Accept skill names in a plain-text reply when no suitable tool is available. Wait for an explicit selection, even when only one skill is offered. A preselected option or a pending tool acknowledgment is insufficient. End on cancellation or an empty selection. Ask for clarification if a selection does not match the catalog.
3. Run only the catalog commands for explicitly selected skills, with the project root as the working directory. Install skill files to `<project>/.agents/skills/` using the `universal` target and project scope. The CLI records installs in the project's `skills-lock.json`. Check that `.agents`, `.agents/skills`, and `skills-lock.json` are not symlinks before running the installer. Skip a selected skill already installed there. Report an occupied target without a valid `SKILL.md` as a conflict and leave it in place.
4. Verify each successful install with `test -f .agents/skills/<name>/SKILL.md` from the project root. Report installed, already present, or failed for the selected skills and include their project-relative paths.
