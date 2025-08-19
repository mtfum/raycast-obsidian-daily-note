import { showToast, Toast, getPreferenceValues, open } from "@raycast/api";
import { promises as fs } from "fs";
import path from "path";

interface Preferences {
  vaultPath: string;
  targetFolder: string;
  templateFile?: string;
  openInObsidian: boolean;
}

export default async function Command() {
  try {
    const preferences = getPreferenceValues<Preferences>();
    const { vaultPath, targetFolder, templateFile, openInObsidian } = preferences;

    // Get today's date in yyyy-MM-dd format
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    const fileName = `${year}-${month}-${day}.md`;

    // Build the full path to the daily note
    const fullTargetPath = path.join(vaultPath, targetFolder);
    const filePath = path.join(fullTargetPath, fileName);

    // Ensure the target folder exists
    await fs.mkdir(fullTargetPath, { recursive: true });

    // Check if the file already exists
    let fileExists = false;
    try {
      await fs.access(filePath);
      fileExists = true;
    } catch {
      // File doesn't exist, we'll create it
    }

    // Create the file if it doesn't exist
    if (!fileExists) {
      let content = "";

      // Try to use template file if specified
      if (templateFile) {
        try {
          // Check if template path is absolute or relative to vault
          const templatePath = path.isAbsolute(templateFile) 
            ? templateFile 
            : path.join(vaultPath, templateFile);
          
          content = await fs.readFile(templatePath, "utf-8");
          
          // Replace template variables
          content = content
            .replace(/{{date}}/g, `${year}-${month}-${day}`)
            .replace(/{{title}}/g, `${year}-${month}-${day}`)
            .replace(/{{year}}/g, year.toString())
            .replace(/{{month}}/g, month)
            .replace(/{{day}}/g, day);
        } catch (error) {
          console.error("Failed to read template file:", error);
          // Fall back to default content
          content = getDefaultContent(year, month, day);
        }
      } else {
        content = getDefaultContent(year, month, day);
      }

      await fs.writeFile(filePath, content, "utf-8");
      
      await showToast({
        style: Toast.Style.Success,
        title: "Daily Note Created",
        message: fileName,
      });
    } else {
      await showToast({
        style: Toast.Style.Success,
        title: "Daily Note Already Exists",
        message: fileName,
      });
    }

    // Open in Obsidian if preference is set
    if (openInObsidian) {
      // Build the obsidian:// URL
      const relativePath = path.join(targetFolder, fileName);
      const obsidianUrl = `obsidian://open?vault=${encodeURIComponent(path.basename(vaultPath))}&file=${encodeURIComponent(relativePath)}`;
      await open(obsidianUrl);
    }
  } catch (error) {
    await showToast({
      style: Toast.Style.Failure,
      title: "Failed to Create Daily Note",
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}

function getDefaultContent(year: string, month: string, day: string): string {
  return `---
date: ${year}-${month}-${day}
tags: [daily-note]
---

# ${year}-${month}-${day}

## Tasks

- [ ] 

## Notes

`;
}