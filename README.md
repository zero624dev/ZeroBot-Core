<a id="readme-top"></a>

<br />
<div align="center">
  <a href="https://github.com/zero624dev/ZeroBot-Core">
    <img src="https://cdn.discordapp.com/avatars/606821254170804256/0b04edeb318571a6e49b4f490fa0cd30.png?size=2048" alt="Logo" width="80" height="80">
  </a>
  <h3 align="center">ZeroBot-Core</h3>
  <p align="center">
    Reusable Discord bot core template based on ZeroBot-V4
  </p>
</div>

### Built With

[![Typescript](https://img.shields.io/badge/typescript-35495E?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org)
[![Bun](https://img.shields.io/badge/bun-35495E?style=for-the-badge&logo=bun)](https://bun.sh)
[![Discord.js](https://img.shields.io/badge/Discord.js-35495E?style=for-the-badge&logo=Discord.js)](https://discord.js.org)

## Getting Started

### Prerequisites

This project uses [Bun](https://bun.sh/). Please install it from the official homepage.

### Installation

1. Clone the repo
   ```sh
   git clone https://github.com/zero624dev/ZeroBot-Core.git
   ```
2. Install NPM packages
   ```sh
   bun install
   ```
3. Configure environment variables
   ```sh
   cp .env.example .env
   ```
   Fill in `DISCORD_TOKEN` in `.env`.

### Environment Variables

| Variable | Required | Description |
| --- | :---: | --- |
| `NODE_ENV` | No | Runtime environment (`development` disables Discord channel logging) |
| `DISCORD_TOKEN` | Yes | Discord bot token |
| `LOGGING_CHANNEL_ID` | No | Channel ID for Discord logging (skipped if empty) |
| `SUPPORT_GUILD_ID` | No | Guild ID used to locate the target shard for logging in multi-shard setups |

### Scripts

- `bun run dev` — Start the bot in watch mode
- `bun run start` — Start the bot
- `bun run lint` — Run ESLint
- `bun run typecheck` — Run TypeScript type checking

## Project Structure

```text
src/
├── index.ts        # ShardingManager entry point
├── bot.ts          # Core initialization (commands, events, services, client options)
├── commands/       # Application commands
├── events/         # Discord client event handlers
├── services/       # Background/shared services
├── utils/          # Shared utilities (colors, discord, localization)
└── core/           # Core framework (Core, interaction handlers, types, helpers, utils)
```

## Contributing

### Important

<b>Adhere to the ESLint rules!</b>

1. Test your changes by running a devserver
   ```sh
   bun run dev
   ```
2. Check linting and types
   ```sh
   bun run lint
   bun run typecheck
   ```
3. Create a new branch
4. Commit changes to that branch
5. Open a pull request
