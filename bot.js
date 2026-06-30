// Run dotenv
require('dotenv').config();
const fs = require('fs'); 
const wait = require('util').promisify(setTimeout)

const Discord = require('discord.js');    
const { Client, GatewayIntentBits } = require('discord.js');


const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });
var animal_list = ["dog", "fish", "bird", "bug"]

client.on('clientReady', () => {
    console.log(`Logged in as ${client.user.tag}!`);
});

client.on('messageCreate', async (msg) => {
    if (!msg.author.bot) return;
    const int_val = Number(msg.content);
    if (msg.content.includes('You won') || msg.content.includes('You caught')) {
      const random_num = Math.floor((Math.random() * animal_list.length));
      await wait(3000);
      msg.reply(animal_list[random_num]);
    }
  });


client.login(process.env.DISCORD_TOKEN);
