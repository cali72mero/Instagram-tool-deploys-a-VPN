module.exports = {
    name: 'skip',
    aliases: ['s', 'überspringen'],
    description: 'Überspringt den aktuellen Song',
    execute(message, args, client) {
        const queue = client.queues.get(message.guild.id);
        
        if (!message.member.voice.channel) {
            return message.reply('Du musst in einem Sprachkanal sein, um die Musik zu überspringen!');
        }
        
        if (!queue || !queue.songs.length) {
            return message.reply('Es gibt keine Songs in der Warteschlange!');
        }

        queue.player.stop();
        message.channel.send('⏭️ Song übersprungen!');
    }
};