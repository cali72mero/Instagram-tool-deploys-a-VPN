module.exports = {
    name: 'clear',
    aliases: ['clearqueue', 'leeren'],
    description: 'Leert die gesamte Warteschlange',
    execute(message, args, client) {
        const queue = client.queues.get(message.guild.id);
        
        if (!message.member.voice.channel) {
            return message.reply('Du musst in einem Sprachkanal sein!');
        }
        
        if (!queue || queue.songs.length <= 1) {
            return message.reply('Die Warteschlange ist bereits leer!');
        }

        // Keep only the currently playing song
        queue.songs = [queue.songs[0]];
        
        message.channel.send('🗑️ Warteschlange geleert!');
    }
};