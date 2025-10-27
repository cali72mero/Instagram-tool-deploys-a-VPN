module.exports = {
    name: 'shuffle',
    aliases: ['mix', 'mischen'],
    description: 'Mischt die Warteschlange',
    execute(message, args, client) {
        const queue = client.queues.get(message.guild.id);
        
        if (!message.member.voice.channel) {
            return message.reply('Du musst in einem Sprachkanal sein!');
        }
        
        if (!queue || queue.songs.length < 3) {
            return message.reply('Es müssen mindestens 3 Songs in der Warteschlange sein!');
        }

        // Keep the first song (currently playing) and shuffle the rest
        const current = queue.songs.shift();
        queue.songs = shuffle(queue.songs);
        queue.songs.unshift(current);
        
        message.channel.send('🔀 Warteschlange gemischt!');
    }
};

function shuffle(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}