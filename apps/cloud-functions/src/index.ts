import * as logger from "firebase-functions/logger";
import { setGlobalOptions } from "firebase-functions/v2";
import { onRequest } from "firebase-functions/v2/https";
import { sendDiscordMessage } from "./feat/discord/message";

setGlobalOptions({ maxInstances: 10 });

export const discord = onRequest(
  { cors: true, secrets: ["DISCORD_BOT_TOKEN", "DISCORD_CHANNEL_ID"] },
  async (req, res) => {
    if (!process.env.DISCORD_BOT_TOKEN) {
      logger.error("missing required secret: DISCORD_BOT_TOKEN");
      res.status(500).send("DISCORD_BOT_TOKEN not configured");
      return;
    }

    if (!process.env.DISCORD_CHANNEL_ID) {
      logger.error("missing required secret: DISCORD_CHANNEL_ID");
      res.status(500).send("DISCORD_CHANNEL_ID not configured");
      return;
    }

    const message = req.query.message as string;
    if (!message) {
      res.status(500).send("missing required url parameter: message");
      return;
    }

    try {
      await sendDiscordMessage(
        process.env.DISCORD_BOT_TOKEN,
        process.env.DISCORD_CHANNEL_ID,
        message,
      );
      res.status(200).send({ ok: true });
    } catch (error) {
      logger.error(error);
      res.status(500).send(error instanceof Error ? error.message : error);
    }
  },
);
