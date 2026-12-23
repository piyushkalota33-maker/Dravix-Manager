import {
  ChatInputCommandInteraction,
  SlashCommandBuilder,
  MessageFlags,
  PermissionFlagsBits
} from "discord.js";

export const autoresponderCommand = {
  data: new SlashCommandBuilder()
    .setName("autoresponder")
    .setDescription("Manage Dravix Manager autoresponders")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addSubcommand(sub =>
      sub
        .setName("add")
        .setDescription("Add an autoresponder")
        .addStringOption(option =>
          option
            .setName("keyword")
            .setDescription("Trigger keyword")
            .setRequired(true)
        )
        .addStringOption(option =>
          option
            .setName("reply")
            .setDescription("Automatic reply")
            .setRequired(true)
        )
    ),

  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({
      content: "Autoresponder command is ready for configuration.",
      flags: MessageFlags.Ephemeral
    });
  }
};
