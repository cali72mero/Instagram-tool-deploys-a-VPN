const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'donate',
    aliases: ['spenden', 'support'],
    description: 'Zeigt Informationen zum Spenden',
    execute(message, args, client) {
        const embed = new EmbedBuilder()
            .setColor('#FFD700')
            .setTitle('💰 Unterstütze den Bot!')
            .setDescription('Vielen Dank, dass du den Bot unterstützen möchtest! Deine Spende hilft uns, den Bot am Laufen zu halten und neue Features zu entwickeln.')
            .addFields(
                { 
                    name: '💳 Spendenmöglichkeiten', 
                    value: `
                    **PayPal:** [paypal.me/deinlink](https://paypal.me/)
                    **Patreon:** [patreon.com/deinbot](https://patreon.com/)
                    **Ko-fi:** [ko-fi.com/deinbot](https://ko-fi.com/)
                    **Bitcoin:** \`1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa\`
                    `, 
                    inline: false 
                },
                {
                    name: '🎁 Vorteile für Spender',
                    value: `
                    • Exklusive Bot-Features
                    • Prioritäts-Support
                    • Spezielle Rolle auf unserem Discord
                    • Früher Zugang zu neuen Features
                    • Keine Werbung
                    `,
                    inline: false
                }
            )
            .setFooter({ text: 'Jede Spende wird geschätzt! ❤️' })
            .setTimestamp();

        message.channel.send({ embeds: [embed] });
    }
};