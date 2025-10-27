module.exports = {
    name: 'loop',
    aliases: ['repeat', 'wiederholen'],
    description: 'Wiederholt den aktuellen Song',
    execute(message, args, client) {
        const queue = client.queues.get(message.guild.id);
        
        if (!message.member.voice.channel) {
            return message.reply('Du musst in einem Sprachkanal sein!');
        }
        
        if (!queue || !queue.songs.length) {
            return message.reply('Es wird gerade keine Musik abgespielt!');
        }

        queue.loop = !queue.loop;
        message.channel.send(queue.loop ? '🔁 Loop aktiviert!' : '🔁 Loop deaktiviert!');
    }
};