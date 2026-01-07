---
name: install-opencode-skills
description: Install OpenCode skills from the anthropics/skills repository or other sources. Use this when the user wants to install skills to ~/.config/opencode/skill/, list installed skills, or clone skills from GitHub repositories.
---

# Install OpenCode Skills

## Overview

This skill helps install skills into OpenCode's skills directory (`~/.config/opencode/skill/`). It supports installing skills from the official anthropics/skills repository or custom skill repositories.

## Installation Methods

### Install from anthropics/skills Repository

Clone the official Anthropic skills repository and install all skills:

```bash
git clone --depth 1 https://github.com/anthropics/skills.git /tmp/anthropics-skills
cp -r /tmp/anthropics-skills/skills/* ~/.config/opencode/skill/
rm -rf /tmp/anthropics-skills
```

### Install from Custom GitHub Repository

Install skills from any GitHub repository containing skill definitions:

```bash
git clone <repository-url> /tmp/custom-skills
cp -r /tmp/custom-skills/skills/* ~/.config/opencode/skill/
rm -rf /tmp/custom-skills
```

### Install from Local Path

Copy skills from a local directory:

```bash
cp -r /path/to/skills/* ~/.config/opencode/skill/
```

## List Installed Skills

List all currently installed skills:

```bash
ls ~/.config/opencode/skill/
```

## Skill Validation

After installation, verify that skills are properly formatted by checking:

1. Each skill directory has a `SKILL.md` file
2. SKILL.md contains valid YAML frontmatter with `name` and `description`
3. Skill name matches directory name

## Common Skill Repositories

- **anthropics/skills**: Official Anthropic skills repository with 16+ skills for various tasks
- **Custom repositories**: Any GitHub repository following the OpenCode skills structure

## Available Skills from anthropics/skills

When installed from the official repository, you get these skills:

- `algorithmic-art` - Creating algorithmic art using p5.js
- `brand-guidelines` - Anthropic's brand colors and typography
- `canvas-design` - Creating visual art designs
- `doc-coauthoring` - Structured workflow for co-authoring documentation
- `docx` - Microsoft Word document manipulation
- `frontend-design` - Production-grade frontend interfaces
- `internal-comms` - Internal communications templates
- `mcp-builder` - Building MCP servers
- `pdf` - PDF manipulation toolkit
- `pptx` - PowerPoint presentation creation/editing
- `skill-creator` - Guide for creating new skills
- `slack-gif-creator` - Creating animated GIFs for Slack
- `theme-factory` - Styling artifacts with themes
- `web-artifacts-builder` - Multi-component web artifacts
- `webapp-testing` - Testing web applications with Playwright
- `xlsx` - Excel spreadsheet manipulation
