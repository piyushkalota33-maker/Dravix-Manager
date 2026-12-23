import {
  ChatInputCommandInteraction,
  SlashCommandBuilder,
  MessageFlags
} from "discord.js";

export const data = new SlashCommandBuilder()
  .setName("ping")
  .setDescription("Check Dravix Manager bot latency");

export async function execute(interaction: ChatInputCommandInteraction) {
  await interaction.reply({
    content: `Pong! 🏓 ${interaction.client.ws.ping}ms`,
    flags: MessageFlags.Ephemeral
  });
}
