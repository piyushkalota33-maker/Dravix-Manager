import {
  ChatInputCommandInteraction,
  SlashCommandBuilder,
  MessageFlags
} from "discord.js";

export const pingCommand = {
  data: new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Check Dravix Manager bot latency"),

  async execute(interaction: ChatInputCommandInteraction) {
    const latency = interaction.client.ws.ping;

    await interaction.reply({
      content: `🏓 Pong! Bot Latency: ${latency}ms`,
      flags: MessageFlags.Ephemeral
    });
  }
};
