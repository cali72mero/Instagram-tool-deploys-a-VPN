module.exports = {
    name: 'loopqueue',
    aliases: ['loopq', 'queueloop'],
    description: 'Wiederholt die gesamte Warteschlange',
    execute(message, args, client) {
        const queue = client.queues.get(message.guild.id);
        
        if (!message.member.voice.channel) {
            return message.reply('Du musst in einem Sprachkanal sein!');
        }
        
        if (!queue || !queue.songs.length) {
            return message.reply('Es wird gerade keine Musik abgespielt!');
        }

        queue.loopQueue = !queue.loopQueue;
        message.channel.send(queue.loopQueue ? '🔁 Warteschlangen-Loop aktiviert!' : '🔁 Warteschlangen-Loop deaktiviert!');
    }
};