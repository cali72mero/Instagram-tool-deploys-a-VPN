module.exports = {
    name: 'remove',
    aliases: ['rm', 'entfernen'],
    description: 'Entfernt einen Song aus der Warteschlange',
    execute(message, args, client) {
        const queue = client.queues.get(message.guild.id);
        
        if (!message.member.voice.channel) {
            return message.reply('Du musst in einem Sprachkanal sein!');
        }
        
        if (!queue || !queue.songs.length) {
            return message.reply('Die Warteschlange ist leer!');
        }

        if (!args[0]) {
            return message.reply('Bitte gib die Nummer des Songs an, den du entfernen möchtest!');
        }

        const songIndex = parseInt(args[0]);
        
        if (isNaN(songIndex) || songIndex < 1 || songIndex >= queue.songs.length) {
            return message.reply('Ungültige Song-Nummer!');
        }

        const removed = queue.songs.splice(songIndex, 1)[0];
        message.channel.send(`❌ **${removed.title}** wurde aus der Warteschlange entfernt!`);
    }
};