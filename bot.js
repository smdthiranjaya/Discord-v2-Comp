require("dotenv").config();
const {
  Client,
  GatewayIntentBits,
  REST,
  Routes,
  SlashCommandBuilder,
} = require("discord.js");

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages],
});

const COMPONENTS_V2_FLAG = 1 << 15;

client.once("ready", async () => {
  console.log(`✅ Bot is ready! Logged in as ${client.user.tag}`);

  const commands = [
    new SlashCommandBuilder()
      .setName("components")
      .setDescription(
        "Test all Discord Components v2 features with lorem ipsum content"
      )
      .toJSON(),
  ];

  const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);

  try {
    console.log("🔄 Registering slash commands...");
    await rest.put(Routes.applicationCommands(process.env.CLIENT_ID), {
      body: commands,
    });
    console.log("✅ Slash commands registered successfully!");
  } catch (error) {
    console.error("❌ Error registering commands:", error);
  }
});

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "components") {
    try {
      const componentsV2Message = {
        flags: COMPONENTS_V2_FLAG,
        components: [
          {
            type: 17,
            accent_color: 0x5865f2,
            components: [
              {
                type: 10,
                content:
                  "# 🎨 Discord Components V2 Demo\nLorem ipsum dolor sit amet, consectetur adipiscing elit. **Sed do eiusmod tempor** incididunt ut labore.",
              },
              {
                type: 10,
                content:
                  "*Ut enim ad minim veniam*, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
              },
              {
                type: 14,
                divider: true,
                spacing: 2,
              },
              {
                type: 9,
                components: [
                  {
                    type: 10,
                    content:
                      "## 📸 Section with Thumbnail\nDuis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
                  },
                ],
                accessory: {
                  type: 11,
                  media: {
                    url: "https://cdn.discordapp.com/embed/avatars/0.png",
                  },
                  description: "Discord logo thumbnail",
                },
              },
              {
                type: 1,
                components: [
                  {
                    type: 2,
                    style: 1,
                    label: "Primary",
                    custom_id: "btn_primary",
                    emoji: { name: "🎯" },
                  },
                  {
                    type: 2,
                    style: 2,
                    label: "Secondary",
                    custom_id: "btn_secondary",
                    emoji: { name: "⚙️" },
                  },
                  {
                    type: 2,
                    style: 3,
                    label: "Success",
                    custom_id: "btn_success",
                    emoji: { name: "✅" },
                  },
                  {
                    type: 2,
                    style: 4,
                    label: "Danger",
                    custom_id: "btn_danger",
                    emoji: { name: "⚠️" },
                  },
                  {
                    type: 2,
                    style: 5,
                    label: "Docs",
                    url: "https://discord.com/developers/docs",
                    emoji: { name: "📚" },
                  },
                ],
              },
            ],
          },
          {
            type: 14,
            divider: true,
            spacing: 1,
          },
          {
            type: 12,
            items: [
              {
                media: {
                  url: "https://cdn.discordapp.com/embed/avatars/1.png",
                },
                description: "Gallery image 1 - Lorem ipsum",
              },
              {
                media: {
                  url: "https://cdn.discordapp.com/embed/avatars/2.png",
                },
                description: "Gallery image 2 - Dolor sit amet",
              },
              {
                media: {
                  url: "https://cdn.discordapp.com/embed/avatars/3.png",
                },
                description: "Gallery image 3 - Consectetur adipiscing",
              },
            ],
          },
          {
            type: 17,
            accent_color: 0xeb459e,
            components: [
              {
                type: 10,
                content:
                  "### 🎪 Interactive Components Section\nExcepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
              },
              {
                type: 1,
                components: [
                  {
                    type: 3,
                    custom_id: "select_string",
                    placeholder: "Choose lorem options...",
                    min_values: 1,
                    max_values: 3,
                    options: [
                      {
                        label: "Lorem Ipsum",
                        value: "lorem",
                        description: "Dolor sit amet consectetur",
                        emoji: { name: "📝" },
                      },
                      {
                        label: "Adipiscing Elit",
                        value: "adipiscing",
                        description: "Sed do eiusmod tempor",
                        emoji: { name: "✨" },
                      },
                      {
                        label: "Incididunt Ut",
                        value: "incididunt",
                        description: "Labore et dolore magna",
                        emoji: { name: "🎨" },
                      },
                      {
                        label: "Aliqua Enim",
                        value: "aliqua",
                        description: "Ad minim veniam quis",
                        emoji: { name: "🌟" },
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            type: 14,
            divider: false,
            spacing: 2,
          },
          {
            type: 9,
            components: [
              {
                type: 10,
                content:
                  "## 🔘 Section with Button Accessory\nQuis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
              },
              {
                type: 10,
                content:
                  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
              },
            ],
            accessory: {
              type: 2,
              style: 1,
              label: "Action",
              custom_id: "section_button",
              emoji: { name: "🚀" },
            },
          },
          {
            type: 1,
            components: [
              {
                type: 5,
                custom_id: "select_user",
                placeholder: "Select users (Lorem test)...",
                min_values: 1,
                max_values: 3,
              },
            ],
          },
          {
            type: 1,
            components: [
              {
                type: 6,
                custom_id: "select_role",
                placeholder: "Select roles (Ipsum test)...",
                min_values: 1,
                max_values: 3,
              },
            ],
          },
          {
            type: 1,
            components: [
              {
                type: 8,
                custom_id: "select_channel",
                placeholder: "Select channels (Dolor test)...",
                min_values: 1,
                max_values: 3,
              },
            ],
          },
          {
            type: 1,
            components: [
              {
                type: 7,
                custom_id: "select_mentionable",
                placeholder: "Select users/roles (Amet test)...",
                min_values: 1,
                max_values: 3,
              },
            ],
          },
          {
            type: 17,
            accent_color: 0x57f287,
            spoiler: false,
            components: [
              {
                type: 10,
                content:
                  "### ✅ Components V2 Features Showcased\n• **Containers** with accent colors\n• **Sections** with thumbnail and button accessories\n• **Text Display** for formatted content\n• **Media Gallery** for image collections\n• **Separators** with different spacing\n• **All interactive components** (buttons & selects)\n• **Lorem ipsum** content throughout!",
              },
              {
                type: 14,
                divider: true,
                spacing: 1,
              },
              {
                type: 10,
                content:
                  "*Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.*",
              },
            ],
          },
        ],
      };

      await interaction.reply(componentsV2Message);
      console.log("✅ Components v2 message sent successfully!");
    } catch (error) {
      console.error("❌ Error sending message:", error);
      await interaction.reply({
        content:
          "❌ An error occurred while creating the Components v2 message.",
        ephemeral: true,
      });
    }
  }
});

client.on("interactionCreate", async (interaction) => {
  if (interaction.isButton()) {
    await interaction.reply({
      content: `🔘 You clicked: **${interaction.customId}**\nLorem ipsum dolor sit amet!`,
      ephemeral: true,
    });
  }

  if (interaction.isStringSelectMenu()) {
    const values = interaction.values.join(", ");
    await interaction.reply({
      content: `📝 String Select: **${values}**\nConsectetur adipiscing elit!`,
      ephemeral: true,
    });
  }

  if (interaction.isUserSelectMenu()) {
    const users = interaction.values.map((id) => `<@${id}>`).join(", ");
    await interaction.reply({
      content: `👥 Selected users: ${users}\nSed do eiusmod tempor!`,
      ephemeral: true,
    });
  }

  if (interaction.isRoleSelectMenu()) {
    const roles = interaction.values.map((id) => `<@&${id}>`).join(", ");
    await interaction.reply({
      content: `🎭 Selected roles: ${roles}\nIncididunt ut labore!`,
      ephemeral: true,
    });
  }

  if (interaction.isChannelSelectMenu()) {
    const channels = interaction.values.map((id) => `<#${id}>`).join(", ");
    await interaction.reply({
      content: `📺 Selected channels: ${channels}\nEt dolore magna!`,
      ephemeral: true,
    });
  }

  if (interaction.isMentionableSelectMenu()) {
    const mentions = interaction.values
      .map((id) => {
        const user = interaction.guild.members.cache.get(id);
        const role = interaction.guild.roles.cache.get(id);
        return user ? `<@${id}>` : role ? `<@&${id}>` : id;
      })
      .join(", ");
    await interaction.reply({
      content: `💬 Selected mentionables: ${mentions}\nAliqua ut enim!`,
      ephemeral: true,
    });
  }
});

client.login(process.env.DISCORD_TOKEN);
