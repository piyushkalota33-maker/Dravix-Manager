import {
  Client,
  GatewayIntentBits,
  Events,
  REST,
  Routes
} from "discord.js";

import dotenv from "dotenv";
import { commands } from "./commands";

dotenv.config();

const TOKEN = process.env.DISCORD_TOKEN;
const CLIENT_ID = process.env.CLIENT_ID;

if (!TOKEN || !CLIENT_ID) {
  throw new Error("Missing DISCORD_TOKEN or CLIENT_ID.");
}

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once(Events.ClientReady, async (readyClient) => {
  console.log("--------------------------------");
  console.log("DRAVIX MANAGER ONLINE");
  console.log(`Bot: ${readyClient.user.tag}`);
  console.log(`Servers: ${readyClient.guilds.cache.size}`);
  console.log("--------------------------------");

  try {
    const rest = new REST({ version: "10" }).setToken(TOKEN);

    await rest.put(
      Routes.applicationCommands(CLIENT_ID),
      {
        body: commands.map(command => command.data.toJSON())
      }
    );

    console.log("Slash commands registered successfully.");
  } catch (error) {
    console.error("Command registration failed:", error);
  }
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  const command = commands.find(
    cmd => cmd.data.name === interaction.commandName
  );

  if (!command) return;

  try {
    await command.execute(interaction);
  } catch (error) {
    console.error("Command execution failed:", error);

    if (interaction.replied || interaction.deferred) {
      await interaction.followUp({
        content: "Something went wrong while executing this command.",
        ephemeral: true
      });
    } else {
      await interaction.reply({
        content: "Something went wrong while executing this command.",
        ephemeral: true
      });
    }
  }
});

client.login(TOKEN);
