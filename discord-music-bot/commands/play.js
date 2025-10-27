const { joinVoiceChannel, createAudioPlayer, createAudioResource, AudioPlayerStatus } = require('@discordjs/voice');
const ytdl = require('ytdl-core');
const yts = require('youtube-sr').default;
const playdl = require('play-dl');
const SpotifyWebApi = require('spotify-web-api-node');

// Initialize Spotify API
const spotifyApi = new SpotifyWebApi({
    clientId: process.env.SPOTIFY_CLIENT_ID,
    clientSecret: process.env.SPOTIFY_CLIENT_SECRET
});

// Authenticate Spotify
async function authenticateSpotify() {
    try {
        const data = await spotifyApi.clientCredentialsGrant();
        spotifyApi.setAccessToken(data.body['access_token']);
        setTimeout(authenticateSpotify, data.body['expires_in'] * 1000);
    } catch (error) {
        console.error('Spotify authentication error:', error);
        setTimeout(authenticateSpotify, 60000);
    }
}

authenticateSpotify();

module.exports = {
    name: 'play',
    aliases: ['p', 'spielen'],
    description: 'Spielt einen Song von YouTube oder Spotify',
    async execute(message, args, client) {
        const voiceChannel = message.member.voice.channel;
        
        if (!voiceChannel) {
            return message.reply('Du musst in einem Sprachkanal sein, um Musik abzuspielen!');
        }

        const permissions = voiceChannel.permissionsFor(message.client.user);
        if (!permissions.has('Connect') || !permissions.has('Speak')) {
            return message.reply('Ich brauche die Berechtigung, deinem Sprachkanal beizutreten und zu sprechen!');
        }

        if (!args.length) {
            return message.reply('Bitte gib einen Song-Namen oder URL an!');
        }

        const searchString = args.join(' ');
        let songInfo = null;
        let song = null;

        try {
            // Check if it's a Spotify link
            if (searchString.includes('spotify.com')) {
                song = await handleSpotify(searchString);
            } 
            // Check if it's a YouTube URL
            else if (ytdl.validateURL(searchString)) {
                songInfo = await ytdl.getInfo(searchString);
                song = {
                    title: songInfo.videoDetails.title,
                    url: songInfo.videoDetails.video_url,
                    duration: songInfo.videoDetails.lengthSeconds,
                    thumbnail: songInfo.videoDetails.thumbnails[0].url,
                    author: songInfo.videoDetails.author.name
                };
            } 
            // Search on YouTube
            else {
                const searchResults = await yts.search(searchString, { limit: 1 });
                if (!searchResults || searchResults.length === 0) {
                    return message.reply('Keine Ergebnisse gefunden!');
                }
                
                const video = searchResults[0];
                song = {
                    title: video.title,
                    url: video.url,
                    duration: video.duration,
                    thumbnail: video.thumbnail?.url || '',
                    author: video.channel?.name || 'Unknown'
                };
            }

            // Get or create queue
            let queue = client.queues.get(message.guild.id);
            
            if (!queue) {
                queue = {
                    textChannel: message.channel,
                    voiceChannel: voiceChannel,
                    connection: null,
                    songs: [],
                    volume: parseInt(process.env.DEFAULT_VOLUME) || 50,
                    playing: true,
                    player: createAudioPlayer()
                };

                client.queues.set(message.guild.id, queue);

                try {
                    const connection = joinVoiceChannel({
                        channelId: voiceChannel.id,
                        guildId: message.guild.id,
                        adapterCreator: message.guild.voiceAdapterCreator,
                    });
                    queue.connection = connection;
                    connection.subscribe(queue.player);
                } catch (error) {
                    console.error(error);
                    client.queues.delete(message.guild.id);
                    return message.reply('Fehler beim Beitreten des Sprachkanals!');
                }
            }

            queue.songs.push(song);
            
            if (queue.songs.length === 1) {
                play(message.guild, queue.songs[0], client);
            } else {
                message.channel.send(`✅ **${song.title}** wurde zur Warteschlange hinzugefügt!`);
            }

        } catch (error) {
            console.error(error);
            message.reply('Es gab einen Fehler beim Verarbeiten deiner Anfrage!');
        }
    }
};

async function handleSpotify(url) {
    try {
        const trackId = url.split('/track/')[1]?.split('?')[0];
        if (!trackId) throw new Error('Invalid Spotify URL');

        const track = await spotifyApi.getTrack(trackId);
        const searchQuery = `${track.body.artists[0].name} ${track.body.name}`;
        
        const searchResults = await yts.search(searchQuery, { limit: 1 });
        if (!searchResults || searchResults.length === 0) {
            throw new Error('No YouTube results found for Spotify track');
        }

        const video = searchResults[0];
        return {
            title: track.body.name,
            url: video.url,
            duration: Math.floor(track.body.duration_ms / 1000),
            thumbnail: track.body.album.images[0]?.url || video.thumbnail?.url || '',
            author: track.body.artists[0].name,
            spotifyTrack: true
        };
    } catch (error) {
        console.error('Spotify handling error:', error);
        throw error;
    }
}

async function play(guild, song, client) {
    const queue = client.queues.get(guild.id);
    
    if (!song) {
        queue.voiceChannel.leave();
        client.queues.delete(guild.id);
        return;
    }

    try {
        const stream = await playdl.stream(song.url);
        const resource = createAudioResource(stream.stream, {
            inputType: stream.type,
            inlineVolume: true
        });
        
        resource.volume?.setVolume(queue.volume / 100);
        
        queue.player.play(resource);
        
        queue.player.on(AudioPlayerStatus.Playing, () => {
            queue.textChannel.send(`🎵 Spiele jetzt: **${song.title}**`);
        });

        queue.player.on(AudioPlayerStatus.Idle, () => {
            queue.songs.shift();
            play(guild, queue.songs[0], client);
        });

        queue.player.on('error', error => {
            console.error('Player error:', error);
            queue.textChannel.send('❌ Fehler beim Abspielen des Songs!');
            queue.songs.shift();
            play(guild, queue.songs[0], client);
        });

    } catch (error) {
        console.error('Play error:', error);
        queue.textChannel.send('❌ Konnte den Song nicht abspielen!');
        queue.songs.shift();
        play(guild, queue.songs[0], client);
    }
}