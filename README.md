# Obsidian Daily Note

A Raycast extension to quickly create and open daily notes in your Obsidian vault.

## Features

- Create daily notes with format `yyyy-MM-dd.md` in your specified folder
- Automatically create target folder if it doesn't exist
- Use custom templates for new notes
- Optionally open notes in Obsidian after creation
- Skip creation if note already exists

## Setup

1. Install the extension in Raycast
2. Configure preferences:
   - **Vault Path**: Absolute path to your Obsidian vault (e.g., `/Users/you/Documents/ObsidianVault`)
   - **Target Folder**: Folder within vault for daily notes (e.g., `Daily` or `Journal/Daily`)
   - **Template File** (optional): Path to template file (absolute or relative to vault)
   - **Open in Obsidian**: Whether to automatically open the note after creation

## Template Variables

If using a template, the following variables will be replaced:

- `{{date}}` - Full date in yyyy-MM-dd format
- `{{title}}` - Same as date
- `{{year}}` - Current year
- `{{month}}` - Current month (zero-padded)
- `{{day}}` - Current day (zero-padded)

## Default Note Format

If no template is specified, new notes are created with:

```markdown
---
date: yyyy-MM-dd
tags: [daily-note]
---

# yyyy-MM-dd

## Tasks

- [ ] 

## Notes

```

## Development

```bash
# Install dependencies
yarn install

# Run in development mode
yarn dev

# Build extension
yarn build

# Lint code
yarn lint
```

## License

MIT