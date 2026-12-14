import "dotenv/config";
import {
  ActivityType,
  GatewayIntentBits,
  Options,
} from "discord.js";

import Core from "~/core/Core";

import { clientReadyEvent } from "~/events/clientReady";
import { errorEvent } from "~/events/error";
import { interactionCreateEvent } from "~/events/interactionCreate";

new Core({
  commands: [],
  events: [
    clientReadyEvent,
    errorEvent,
    interactionCreateEvent,
  ],
  options: {
    intents: [
      GatewayIntentBits.Guilds,
      GatewayIntentBits.GuildMessages,
    ],
    presence: {
      activities: [
        {
          name: "Loading...",
          type: ActivityType.Playing,
        },
      ],
      afk: true,
      status: "idle",
    },
    sweepers: {
      ...Options.DefaultSweeperSettings,
      messages: {
        interval: 3600,
        lifetime: 1800,
      },
    },
  },
  services: [],
  token: process.env["DISCORD_TOKEN"] ?? "",
});
