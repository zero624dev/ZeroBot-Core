import {
  type InteractionEditReplyOptions,
  type InteractionReplyOptions,
  type InteractionUpdateOptions,
  type Locale,
  type MessageComponentInteraction,
  MessageFlags,
  type PermissionResolvable,
  type RepliableInteraction,
} from "discord.js";

import { type CheckExecutableResult } from "~/core/types/BotCommand";

import Colors from "~/utils/colors";
import { permissionFlags } from "~/utils/localization";

export interface HandlerScripts {
  botDoesNotHavePermission: string;
  commandNotFound: string;
  cooldown: string;
  noPermission: string;
  otherInteraction: string;
  pleaseCheckPermissionBelow: string;
  pleaseTryAgainLater: (time: string) => string;
}

const scriptsByLocale: Partial<Record<Locale, HandlerScripts>> = {
  "en-US": {
    botDoesNotHavePermission: "Bot doesn't have permission to execute this command.",
    commandNotFound: "Command not found.",
    cooldown: "Cooldown",
    noPermission: "You don't have permission to use this command.",
    otherInteraction: "This is someone else's interaction.",
    pleaseCheckPermissionBelow: "Please check the following permissions.",
    pleaseTryAgainLater: (time) => {
      return `Please try again later at ${time}.`;
    },
  },
  "ko": {
    botDoesNotHavePermission: "봇이 이 커맨드를 실행할 권한이 없어요.",
    commandNotFound: "커맨드를 찾지 못했어요.",
    cooldown: "쿨다운",
    noPermission: "이 커맨드를 사용할 권한이 없어요.",
    otherInteraction: "다른 사람의 상호작용이에요.",
    pleaseCheckPermissionBelow: "아래 권한을 가지고 있는지 확인해주세요.",
    pleaseTryAgainLater: (time) => {
      return `${time}에 다시 시도해주세요.`;
    },
  },
};

export function getHandlerScripts(locale: Locale): HandlerScripts {
  return scriptsByLocale[locale] ?? scriptsByLocale["en-US"]!;
}

export class HandledInteractionError extends Error {
  readonly causeError: unknown;
  readonly handled: string;

  constructor(handled: string, causeError: unknown) {
    super(handled);
    this.handled = handled;
    this.causeError = causeError;
  }
}

function formatPermissions(permissions: PermissionResolvable[] | undefined, locale: Locale): string {
  if (permissions === undefined || permissions.length === 0) {
    return "";
  }
  const map = permissionFlags as Record<string, string>;
  return permissions
    .map((perm) => {
      const name = String(perm);
      return locale === "ko" ? (map[name] ?? name) : name;
    })
    .join(", ");
}

export async function replyCheckFailure(
  interaction: RepliableInteraction<"cached">,
  result: CheckExecutableResult,
): Promise<void> {
  const scripts = getHandlerScripts(interaction.locale);

  switch (result.reason) {
    case "whitelist": {
      await interaction.reply({
        embeds: [
          {
            color: Colors.error,
            title: scripts.noPermission,
          },
        ],
        flags: [MessageFlags.Ephemeral],
      });
      break;
    }
    case "user_permissions": {
      const perms = formatPermissions(result.missingPermissions, interaction.locale);
      await interaction.reply({
        embeds: [
          {
            color: Colors.error,
            description: `${scripts.pleaseCheckPermissionBelow}\n\`\`\`${perms}\`\`\``,
            title: scripts.noPermission,
          },
        ],
        flags: [MessageFlags.Ephemeral],
      });
      break;
    }
    case "bot_permissions": {
      const perms = formatPermissions(result.missingPermissions, interaction.locale);
      await interaction.reply({
        embeds: [
          {
            color: Colors.error,
            description: `${scripts.pleaseCheckPermissionBelow}\n\`\`\`${perms}\`\`\``,
            title: scripts.botDoesNotHavePermission,
          },
        ],
        flags: [MessageFlags.Ephemeral],
      });
      break;
    }
    case "cooldown": {
      const until = Math.ceil((result.cooldownUntil ?? Date.now()) / 1000);
      await interaction.reply({
        embeds: [
          {
            color: Colors.warn,
            description: scripts.pleaseTryAgainLater(`<t:${until}:R>`),
            title: scripts.cooldown,
          },
        ],
        flags: [MessageFlags.Ephemeral],
      });
      break;
    }
    case undefined: {
      break;
    }
  }
}

export async function replyOrEdit(
  interaction: RepliableInteraction<"cached">,
  payload: InteractionEditReplyOptions | InteractionReplyOptions,
  context: string,
): Promise<void> {
  if (interaction.replied || interaction.deferred) {
    try {
      await interaction.editReply(payload as InteractionEditReplyOptions);
    } catch (error: unknown) {
      throw new HandledInteractionError(`${context} Edit Reply Error`, error);
    }
    return;
  }

  try {
    await interaction.reply(payload as InteractionReplyOptions);
  } catch (error: unknown) {
    throw new HandledInteractionError(`${context} Reply Error`, error);
  }
}

export async function updateOrEditComponent(
  interaction: MessageComponentInteraction<"cached">,
  payload: InteractionEditReplyOptions | InteractionReplyOptions | InteractionUpdateOptions,
  context: string,
): Promise<void> {
  if (interaction.replied || interaction.deferred) {
    try {
      await interaction.editReply(payload as InteractionEditReplyOptions);
    } catch (error: unknown) {
      throw new HandledInteractionError(`${context} Edit Reply Error`, error);
    }
    return;
  }

  try {
    await interaction.update(payload as InteractionUpdateOptions);
  } catch (error: unknown) {
    throw new HandledInteractionError(`${context} Update Error`, error);
  }
}
