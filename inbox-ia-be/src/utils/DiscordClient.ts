import { Client, GatewayIntentBits, TextChannel } from "discord.js";
import { DISCORD_ID_CHANNEL, DISCORD_TOKEN } from "./env";

const discordClient = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages],
});

discordClient.once("clientReady", () => {
  console.log(`🤖 Bot logado como ${discordClient.user?.tag}`);
  if (!!DISCORD_ID_CHANNEL && typeof DISCORD_ID_CHANNEL === 'string') {
  void sendDiscordMessage(
        DISCORD_ID_CHANNEL,
        `✔️ api online`
      );
    }
});

discordClient.login(DISCORD_TOKEN);

export async function sendDiscordMessage(channelId: string, message: string) {
  try {
    const channel = await discordClient.channels.fetch(channelId);
    if (channel && channel.isTextBased()) {
      (channel as TextChannel).send(message);
    } else {
      console.error("❌ Canal inválido ou não é de texto");
    }
  } catch (err) {
    console.error("❌ Erro ao enviar mensagem:", err);
  }
}

export default discordClient;
