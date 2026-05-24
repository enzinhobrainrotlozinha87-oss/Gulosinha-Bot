const {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
  Events
} = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMessageReactions,
    GatewayIntentBits.MessageContent
  ]
});

const TOKEN = "SEU_TOKEN";

client.once(Events.ClientReady, () => {
  console.log(`online como ${client.user.tag}`);
});

client.on(Events.MessageCreate, async (message) => {

  if (message.author.bot) return;

  if (message.content === "!roll") {

    try {

      // pega personagem aleatorio da API Jikan
      const randomId = Math.floor(Math.random() * 20000);

      const response = await fetch(
        `https://api.jikan.moe/v4/characters/${randomId}/full`
      );

      const data = await response.json();

      if (!data.data) {
        return message.reply("personagem bugou 😭 tenta dnv");
      }

      const personagem = data.data;

      const nome = personagem.name;
      const imagem =
        personagem.images.jpg.image_url;

      const anime =
        personagem.anime[0]?.anime?.title ||
        "anime desconhecido";

      const embed = new EmbedBuilder()
        .setColor("#ff9900")
        .setTitle(nome)
        .setDescription(
          `**${anime}**\nReact with any emoji to claim!`
        )
        .setImage(imagem)
        .setFooter({
          text: "jikan roll system ☠️"
        });

      const msg = await message.channel.send({
        embeds: [embed]
      });

      await msg.react("💖");

      const filtro = (reaction, user) => {
        return !user.bot;
      };

      const collector =
        msg.createReactionCollector({
          filter: filtro,
          max: 1,
          time: 30000
        });

      collector.on("collect", async (reaction, user) => {

        await message.channel.send(
          `🎉 ${user} claimou **${nome}**`
        );

      });

      collector.on("end", (collected) => {

        if (collected.size === 0) {
          message.channel.send(
            "ninguem claimou 😭"
          );
        }

      });

    } catch (err) {

      console.log(err);

      message.reply(
        "api da jikan explodiu ☠️"
      );

    }

  }

});

client.login(TOKEN);const {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
  Events
} = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMessageReactions,
    GatewayIntentBits.MessageContent
  ]
});

const TOKEN = "SEU_TOKEN";

client.once(Events.ClientReady, () => {
  console.log(`online como ${client.user.tag}`);
});

client.on(Events.MessageCreate, async (message) => {

  if (message.author.bot) return;

  if (message.content === "!roll") {

    try {

      // pega personagem aleatorio da API Jikan
      const randomId = Math.floor(Math.random() * 20000);

      const response = await fetch(
        `https://api.jikan.moe/v4/characters/${randomId}/full`
      );

      const data = await response.json();

      if (!data.data) {
        return message.reply("personagem bugou 😭 tenta dnv");
      }

      const personagem = data.data;

      const nome = personagem.name;
      const imagem =
        personagem.images.jpg.image_url;

      const anime =
        personagem.anime[0]?.anime?.title ||
        "anime desconhecido";

      const embed = new EmbedBuilder()
        .setColor("#ff9900")
        .setTitle(nome)
        .setDescription(
          `**${anime}**\nReact with any emoji to claim!`
        )
        .setImage(imagem)
        .setFooter({
          text: "jikan roll system ☠️"
        });

      const msg = await message.channel.send({
        embeds: [embed]
      });

      await msg.react("💖");

      const filtro = (reaction, user) => {
        return !user.bot;
      };

      const collector =
        msg.createReactionCollector({
          filter: filtro,
          max: 1,
          time: 30000
        });

      collector.on("collect", async (reaction, user) => {

        await message.channel.send(
          `🎉 ${user} claimou **${nome}**`
        );

      });

      collector.on("end", (collected) => {

        if (collected.size === 0) {
          message.channel.send(
            "ninguem claimou 😭"
          );
        }

      });

    } catch (err) {

      console.log(err);

      message.reply(
        "api da jikan explodiu ☠️"
      );

    }

  }

});

client.login(TOKEN);
