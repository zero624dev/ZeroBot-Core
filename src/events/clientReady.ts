import {
  ActivityType,
  Events,
} from "discord.js";

import { defineEvent } from "~/core/helpers/defineEvent";
import { sendPendingLogs } from "~/core/utils/discordLogger";

export const clientReadyEvent = defineEvent({
  name: Events.ClientReady,
  once: true,

  async execute(core) {
    core.logger.info(`Bot started on ${process.pid}`);

    core.client.user?.setPresence({
      activities: [
        {
          name: "Online",
          type: ActivityType.Playing,
        },
      ],
      afk: false,
      status: "online",
    });

    setInterval(() => {
      void (async () => {
        const shard = core.client.shard;
        let guilds = core.client.guilds.cache.size;
        if (shard !== null && shard.count > 1) {
          const results = await shard.fetchClientValues("guilds.cache.size") as number[];
          let total = 0;
          for (const count of results) {
            total += count;
          }
          guilds = total;
        }
        core.client.user?.setPresence({
          activities: [
            {
              name: `${guilds.toLocaleString()} Servers`,
              type: ActivityType.Watching,
            },
          ],
          afk: false,
          status: "online",
        });
      })();
    }, 60_000);

    await sendPendingLogs(core.client);
  },
});
