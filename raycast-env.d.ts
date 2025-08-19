/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** Vault Path - Absolute path to your Obsidian vault */
  "vaultPath": string,
  /** Target Folder - Folder within the vault for daily notes */
  "targetFolder": string,
  /** Template File - Path to template file (optional, absolute or relative to vault) */
  "templateFile"?: string,
  /** Open in Obsidian - Open the note in Obsidian after creating it */
  "openInObsidian": boolean
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `create-daily-note` command */
  export type CreateDailyNote = ExtensionPreferences & {}
}

declare namespace Arguments {
  /** Arguments passed to the `create-daily-note` command */
  export type CreateDailyNote = {}
}

