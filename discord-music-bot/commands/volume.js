module.exports = {
    name: 'volume',
    aliases: ['vol', 'lautstärke'],
    description: 'Ändert die Lautstärke (0-100)',
    execute(message, args, client) {
        const queue = client.queues.get(message.guild.id);
        
        if (!message.member.voice.channel) {
            return message.reply('Du musst in einem Sprachkanal sein!');
        }
        
        if (!queue) {
            return message.reply('Es wird gerade keine Musik abgespielt!');
        }

        if (!args[0]) {
            return message.reply(`Die aktuelle Lautstärke ist: **${queue.volume}%**`);
        }

        const volume = parseInt(args[0]);
        
        if (isNaN(volume) || volume < 0 || volume > 100) {
            return message.reply('Bitte gib eine Zahl zwischen 0 und 100 an!');
        }

        queue.volume = volume;
        
        if (queue.player.state.resource?.volume) {
            queue.player.state.resource.volume.setVolume(volume / 100);
        }
        
        message.channel.send(`🔊 Lautstärke auf **${volume}%** gesetzt!`);
    }
};