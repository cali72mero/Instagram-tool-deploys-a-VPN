module.exports = {
    name: 'ping',
    aliases: ['latency', 'latenz'],
    description: 'Zeigt die Bot-Latenz',
    async execute(message, args, client) {
        const msg = await message.channel.send('Pinging...');
        
        const latency = msg.createdTimestamp - message.createdTimestamp;
        const apiLatency = Math.round(client.ws.ping);
        
        msg.edit(`🏓 Pong!\n**Bot Latenz:** ${latency}ms\n**API Latenz:** ${apiLatency}ms`);
    }
};