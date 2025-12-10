# Discord Components V2 Boilerplate - Complete Starter Template 🎨

[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)
[![Discord.js](https://img.shields.io/badge/discord.js-v14.16.3-blue.svg)](https://discord.js.org/)
[![Node.js](https://img.shields.io/badge/node-%3E%3D16.9.0-brightgreen.svg)](https://nodejs.org/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![GitHub Issues](https://img.shields.io/github/issues/YOUR_USERNAME/discord-components-v2-boilerplate.svg)](https://github.com/YOUR_USERNAME/discord-components-v2-boilerplate/issues)

> 🎨 Complete Discord bot boilerplate showcasing all Components V2 features including containers, galleries, buttons, and interactive select menus. Perfect starter for Discord.js v14 bot development!

A comprehensive boilerplate Discord bot demonstrating the new **Discord Components V2** features. This project showcases all the latest component types, interactive elements, and layouts available in Discord's updated component system.

## 🌟 Features Demonstrated

This bot provides a complete example of Discord Components V2, including:

### 📦 Component Types

- **Containers (Type 17)** - Styled containers with customizable accent colors
- **Sections (Type 9)** - Content sections with thumbnail and button accessories
- **Text Display (Type 10)** - Markdown-formatted text content
- **Media Gallery (Type 12)** - Image galleries with descriptions
- **Separators (Type 14)** - Visual dividers with adjustable spacing

### 🎮 Interactive Components

- **Buttons** - All 5 button styles (Primary, Secondary, Success, Danger, Link)
- **String Select Menus** - Dropdown menus with custom options
- **User Select Menus** - User picker components
- **Role Select Menus** - Role selection dropdowns
- **Channel Select Menus** - Channel picker components
- **Mentionable Select Menus** - Combined user/role selection

### ✨ Advanced Features

- Accent color customization
- Thumbnail accessories
- Button accessories
- Emoji integration
- Markdown formatting support
- Multiple spacing options
- Interactive responses

## 📸 Preview

The bot sends a comprehensive message showcasing all Components V2 features when you use the `/components` command.

## 🚀 Quick Start

### Prerequisites

- **Node.js** v16.9.0 or higher
- A **Discord Bot Token** ([Create one here](https://discord.com/developers/applications))
- **Discord.js** v14.16.3 or higher

### Installation

1. **Clone this repository**

   ```bash
   git clone https://github.com/yourusername/discord-components-v2-boilerplate.git
   cd discord-components-v2-boilerplate
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env` file in the root directory:

   ```env
   DISCORD_TOKEN=your_bot_token_here
   CLIENT_ID=your_bot_client_id_here
   ```

4. **Start the bot**
   ```bash
   npm start
   ```

## ⚙️ Configuration

### Getting Your Bot Credentials

1. Go to the [Discord Developer Portal](https://discord.com/developers/applications)
2. Create a new application or select an existing one
3. Navigate to the **Bot** section
4. Copy your **Bot Token** (you may need to reset it to view)
5. Go to **OAuth2** → **General** and copy your **Application ID** (CLIENT_ID)

### Bot Permissions

Your bot needs the following permissions:

- `Send Messages`
- `Use Slash Commands`
- `Embed Links`
- `Read Message History`

**OAuth2 URL Generator**: Use scopes `bot` and `applications.commands`

### Invite Link Example

```
https://discord.com/api/oauth2/authorize?client_id=YOUR_CLIENT_ID&permissions=274878024768&scope=bot%20applications.commands
```

## 📖 Usage

Once the bot is running and invited to your server:

1. Type `/components` in any channel
2. The bot will send a comprehensive message displaying all Components V2 features
3. Interact with buttons and select menus to see how they work

### Available Commands

| Command       | Description                                          |
| ------------- | ---------------------------------------------------- |
| `/components` | Displays a comprehensive Components V2 demonstration |

## 🏗️ Project Structure

```
discord-components-v2-boilerplate/
├── bot.js              # Main bot file with all component implementations
├── package.json        # Project dependencies and scripts
├── .env               # Environment variables (not tracked by git)
├── .env.example       # Example environment file
├── .gitignore         # Git ignore file
└── README.md          # This file
```

## 🔧 Technical Details

### Components V2 Flag

Components V2 requires a specific flag to be enabled:

```javascript
const COMPONENTS_V2_FLAG = 1 << 15; // Binary flag for Components V2
```

### Component Type Reference

| Type | Component          | Description                               |
| ---- | ------------------ | ----------------------------------------- |
| 1    | Action Row         | Container for interactive components      |
| 2    | Button             | Clickable button element                  |
| 3    | String Select      | Dropdown with custom options              |
| 5    | User Select        | User picker menu                          |
| 6    | Role Select        | Role picker menu                          |
| 7    | Mentionable Select | User/role picker menu                     |
| 8    | Channel Select     | Channel picker menu                       |
| 9    | Section            | Content section with optional accessories |
| 10   | Text Display       | Markdown text content                     |
| 11   | Media              | Image/thumbnail display                   |
| 12   | Media Gallery      | Collection of images                      |
| 14   | Separator          | Visual divider                            |
| 17   | Container          | Styled content container                  |

### Button Styles

| Style | Description | Color               |
| ----- | ----------- | ------------------- |
| 1     | Primary     | Blurple             |
| 2     | Secondary   | Gray                |
| 3     | Success     | Green               |
| 4     | Danger      | Red                 |
| 5     | Link        | Blue (requires URL) |

## 🎨 Customization

### Changing Accent Colors

Modify the `accent_color` property in containers:

```javascript
{
  type: 17,
  accent_color: 0x5865f2, // Hex color code
  components: [...]
}
```

### Adding More Components

Follow the existing structure in `bot.js` to add new components:

```javascript
{
  type: 10,
  content: "Your **markdown** content here"
}
```

### Creating New Commands

Add new commands in the `commands` array:

```javascript
new SlashCommandBuilder()
  .setName("yourcommand")
  .setDescription("Your command description")
  .toJSON();
```

## 🐛 Troubleshooting

### Bot doesn't respond to commands

- Ensure the bot has proper permissions
- Check that slash commands are registered (see console logs)
- Verify your bot token and client ID are correct

### Components don't display correctly

- Ensure you're using Discord.js v14.16.3 or higher
- Verify the Components V2 flag is set correctly
- Check Discord's API status

### "Invalid Form Body" error

- Verify all component types are correct
- Ensure required fields are present
- Check that URLs are valid (for images and links)

## 📚 Resources

- [Discord.js Documentation](https://discord.js.org/)
- [Discord Developer Portal](https://discord.com/developers/docs)
- [Discord Components Documentation](https://discord.com/developers/docs/interactions/message-components)
- [Discord.js Guide](https://discordjs.guide/)

## 🤝 Contributing

Contributions are welcome! Feel free to:

- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 📝 License

This project is licensed under the ISC License - feel free to use it as a starting point for your own Discord bots!

## 💡 Use Cases

This boilerplate is perfect for:

- Learning Discord Components V2
- Building interactive Discord bots
- Creating rich user interfaces in Discord
- Prototyping component layouts
- Teaching others about Discord bot development

## ⚠️ Important Notes

- **Components V2** is a relatively new feature - ensure your Discord.js version supports it
- The Components V2 flag (`1 << 15`) is required for these components to render
- Some components may not be fully supported on all Discord clients yet
- Always test your components in a development server first

## 🎓 Learning Path

1. Start by running the bot and using `/components`
2. Study the component structure in `bot.js`
3. Modify existing components to understand the syntax
4. Create your own custom component layouts
5. Build something amazing! 🚀

---

**Made with ❤️ for the Discord developer community**

If you find this helpful, consider giving it a ⭐ on GitHub!
