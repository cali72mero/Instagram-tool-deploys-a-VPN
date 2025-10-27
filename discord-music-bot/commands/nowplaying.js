const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'nowplaying',
    aliases: ['np', 'current', 'aktuell'],
    description: 'Zeigt den aktuell spielenden Song',
    execute(message, args, client) {
        const queue = client.queues.get(message.guild.id);
        
        if (!queue || !queue.songs.length) {
            return message.reply('Es wird gerade keine Musik abgespielt!');
        }

        const song = queue.songs[0];
        const embed = new EmbedBuilder()
            .setColor('#0099ff')
            .setTitle('🎵 Aktueller Song')
            .setDescription(`**${song.title}**`)
            .addFields(
                { name: 'Künstler', value: song.author || 'Unbekannt', inline: true },
                { name: 'Dauer', value: formatDuration(song.duration), inline: true },
                { name: 'Lautstärke', value: `${queue.volume}%`, inline: true }
            )
            .setURL(song.url);

        if (song.thumbnail) {
            embed.setThumbnail(song.thumbnail);
        }

        if (song.spotifyTrack) {
            embed.setFooter({ text: 'Von Spotify' });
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