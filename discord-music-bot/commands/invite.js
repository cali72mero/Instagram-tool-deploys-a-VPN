const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'invite',
    aliases: ['einladen', 'inv'],
    description: 'Lädt den Bot zu deinem Server ein',
    execute(message, args, client) {
        const inviteLink = `https://discord.com/api/oauth2/authorize?client_id=${client.user.id}&permissions=8&scope=bot%20applications.commands`;
        
        const embed = new EmbedBuilder()
            .setColor('#0099ff')
            .setTitle('🤖 Lade mich zu deinem Server ein!')
            .setDescription(`[Klicke hier, um mich einzuladen!](${inviteLink})`)
            .addFields(
                { 
                    name: 'Benötigte Berechtigungen', 
                    value: `
                    • Nachrichten lesen/senden
                    • Sprachkanäle beitreten/sprechen
                    • Embeds senden
                    • Reaktionen hinzufügen
                    • Nachrichten verwalten
                    `, 
                    inline: false 
                },
                {
                    name: 'Support Server',
                    value: '[Tritt unserem Discord bei!](https://discord.gg/deinserver)',
                    inline: true
                },
                {
                    name: 'Website',
                    value: '[Besuche unsere Website!](https://deine-website.com)',
                    inline: true
                }
            )
            .setFooter({ text: 'Danke fürs Einladen! 🎵' })
            .setTimestamp();

        message.channel.send({ embeds: [embed] });
    }
};