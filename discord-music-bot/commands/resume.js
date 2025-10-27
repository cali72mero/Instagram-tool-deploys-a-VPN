const { AudioPlayerStatus } = require('@discordjs/voice');

module.exports = {
    name: 'resume',
    aliases: ['unpause', 'fortsetzen'],
    description: 'Setzt die pausierte Wiedergabe fort',
    execute(message, args, client) {
        const queue = client.queues.get(message.guild.id);
        
        if (!message.member.voice.channel) {
            return message.reply('Du musst in einem Sprachkanal sein!');
        }
        
        if (!queue) {
            return message.reply('Es wird gerade keine Musik abgespielt!');
        }

        if (queue.player.state.status !== AudioPlayerStatus.Paused) {
            return message.reply('Die Musik ist nicht pausiert!');
        }

        queue.player.unpause();
        message.channel.send('▶️ Wiedergabe fortgesetzt!');
    }
};