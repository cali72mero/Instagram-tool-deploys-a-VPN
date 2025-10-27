const { AudioPlayerStatus } = require('@discordjs/voice');

module.exports = {
    name: 'pause',
    aliases: ['pausieren'],
    description: 'Pausiert die aktuelle Wiedergabe',
    execute(message, args, client) {
        const queue = client.queues.get(message.guild.id);
        
        if (!message.member.voice.channel) {
            return message.reply('Du musst in einem Sprachkanal sein!');
        }
        
        if (!queue) {
            return message.reply('Es wird gerade keine Musik abgespielt!');
        }

        if (queue.player.state.status === AudioPlayerStatus.Paused) {
            return message.reply('Die Musik ist bereits pausiert!');
        }

        queue.player.pause();
        message.channel.send('⏸️ Musik pausiert!');
    }
};