const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'queue',
    aliases: ['q', 'warteschlange'],
    description: 'Zeigt die aktuelle Warteschlange',
    execute(message, args, client) {
        const queue = client.queues.get(message.guild.id);
        
        if (!queue || !queue.songs.length) {
            return message.reply('Die Warteschlange ist leer!');
        }

        const embed = new EmbedBuilder()
            .setColor('#0099ff')
            .setTitle('🎵 Musik Warteschlange')
            .setDescription(queue.songs.map((song, index) => {
                const duration = formatDuration(song.duration);
                return `${index === 0 ? '**Aktuell:**' : `**${index}.**`} ${song.title} - ${duration}`;
            }).slice(0, 10).join('\n'))
            .setFooter({ text: `${queue.songs.length} Songs in der Warteschlange` });

        if (queue.songs.length > 10) {
            embed.addFields({ 
                name: 'Und mehr...', 
                value: `${queue.songs.length - 10} weitere Songs in der Warteschlange` 
            });
        }

        message.channel.send({ embeds: [embed] });
    }
};

function formatDuration(seconds) {
    if (!seconds) return 'Live';
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
        return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
}