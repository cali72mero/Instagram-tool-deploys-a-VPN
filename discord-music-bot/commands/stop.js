module.exports = {
    name: 'stop',
    aliases: ['leave', 'disconnect', 'dc'],
    description: 'Stoppt die Musik und verlässt den Sprachkanal',
    execute(message, args, client) {
        const queue = client.queues.get(message.guild.id);
        
        if (!message.member.voice.channel) {
            return message.reply('Du musst in einem Sprachkanal sein, um die Musik zu stoppen!');
        }
        
        if (!queue) {
            return message.reply('Es wird gerade keine Musik abgespielt!');
        }

        queue.songs = [];
        queue.player.stop();
        queue.connection.destroy();
        client.queues.delete(message.guild.id);
        
        message.channel.send('⏹️ Musik gestoppt und Sprachkanal verlassen!');
    }
};