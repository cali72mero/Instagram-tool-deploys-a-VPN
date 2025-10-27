const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'help',
    aliases: ['h', 'hilfe', 'commands'],
    description: 'Zeigt alle verfügbaren Befehle',
    execute(message, args, client) {
        const embed = new EmbedBuilder()
            .setColor('#0099ff')
            .setTitle('🎵 Discord Musik Bot - Hilfe')
            .setDescription('Hier sind alle verfügbaren Befehle:')
            .addFields(
                { 
                    name: '🎵 Musik Befehle', 
                    value: `
                    **!play [Song/URL]** - Spielt einen Song von YouTube oder Spotify
                    **!pause** - Pausiert die aktuelle Wiedergabe
                    **!resume** - Setzt die Wiedergabe fort
                    **!skip** - Überspringt den aktuellen Song
                    **!stop** - Stoppt die Musik und verlässt den Kanal
                    **!queue** - Zeigt die Warteschlange
                    **!nowplaying** - Zeigt den aktuellen Song
                    **!volume [0-100]** - Ändert die Lautstärke
                    **!shuffle** - Mischt die Warteschlange
                    **!loop** - Wiederholt den aktuellen Song
                    **!loopqueue** - Wiederholt die gesamte Warteschlange
                    **!remove [Nummer]** - Entfernt einen Song aus der Warteschlange
                    **!clear** - Leert die Warteschlange
                    `, 
                    inline: false 
                },
                {
                    name: '💰 Sonstige Befehle',
                    value: `
                    **!donate** - Zeigt Informationen zum Spenden
                    **!invite** - Lädt den Bot zu deinem Server ein
                    **!ping** - Zeigt die Bot-Latenz
                    `,
                    inline: false
                },
                {
                    name: '🔗 Unterstützte Plattformen',
                    value: `
                    • YouTube (Videos & Playlists)
                    • Spotify (Songs & Playlists)
                    • Direkte URLs
                    `,
                    inline: false
                }
            )
            .setFooter({ text: `Prefix: ${process.env.PREFIX} | Erstellt mit ❤️` })
            .setTimestamp();

        message.channel.send({ embeds: [embed] });
    }
};