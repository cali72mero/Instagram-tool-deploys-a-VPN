require('dotenv').config();
const { Client, GatewayIntentBits, Collection } = require('discord.js');
const fs = require('fs');
const path = require('path');

// Create Discord client
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.GuildMembers
    ]
});

// Collections for commands and queues
client.commands = new Collection();
client.queues = new Map();

// Load commands
const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    const command = require(filePath);
    if ('name' in command && 'execute' in command) {
        client.commands.set(command.name, command);
    } else {
        console.log(`[WARNING] The command at ${filePath} is missing a required "name" or "execute" property.`);
    }
}

// Event handling
client.once('ready', () => {
    console.log(`✅ ${client.user.tag} ist online!`);
    client.user.setActivity('Musik 🎵 | !help', { type: 'LISTENING' });
});

client.on('messageCreate', async message => {
    if (!message.content.startsWith(process.env.PREFIX) || message.author.bot) return;

    const args = message.content.slice(process.env.PREFIX.length).trim().split(/ +/);
    const commandName = args.shift().toLowerCase();

    const command = client.commands.get(commandName) ||
        client.commands.find(cmd => cmd.aliases && cmd.aliases.includes(commandName));

    if (!command) return;

    try {
        await command.execute(message, args, client);
    } catch (error) {
        console.error(error);
        message.reply('Es gab einen Fehler beim Ausführen dieses Befehls!');
    }
});

// Voice state update handling
client.on('voiceStateUpdate', (oldState, newState) => {
    if (oldState.channelId && !newState.channelId && oldState.member.id === client.user.id) {
        const queue = client.queues.get(oldState.guild.id);
        if (queue) {
            queue.songs = [];
            queue.connection.destroy();
            client.queues.delete(oldState.guild.id);
        }
    }
});

// Error handling
client.on('error', console.error);
client.on('warn', console.warn);

// Login to Discord
client.login(process.env.DISCORD_TOKEN);