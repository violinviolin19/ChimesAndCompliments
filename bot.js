// Run dotenv
require('dotenv').config();
const fs = require('fs');
const wait = require('util').promisify(setTimeout);
const { randomInt } = require('crypto');
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent],
});

client.once('clientReady', async () => {
  console.log(`Logged in as ${client.user.tag}!`);

  try {
    const channel = await client.channels.fetch('1473579330113372221');
    if (!channel || !channel.isTextBased()) {
      console.error('Channel not found or is not a text channel.');
      return;
    }
    await woo(channel);
  } catch (error) {
    console.error('Unable to access the target channel:', error);
  }
});

async function woo(channel) {
  const randomNum = randomInt(600000, 3600000);
  await wait(randomNum);
  await channel.send('woo');
  await woo(channel);
}

client.login(process.env.DISCORD_TOKEN).catch((error) => {
  console.error('Failed to log in:', error);
});
