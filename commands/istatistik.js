const { EmbedBuilder } = require("discord.js");
const Discord = require("discord.js");
const moment = require("moment");
const db = require("croxydb");
require("moment-duration-format");
const config = require("../config.json");
const { getBotName, getMainColor, isValidHttpUrl, getTomanFooter } = require("../helpers/tomanTheme");

module.exports = {
  name: "istatistik",
  description: "Mikey botunun anlık istatistiklerini görürsün!",
  type: 1,
  options: [],

  run: async (client, interaction) => {
    const row = new Discord.ActionRowBuilder()
      .addComponents(
        new Discord.ButtonBuilder()
          .setLabel("Yenile")
          .setStyle(Discord.ButtonStyle.Primary)
          .setEmoji("1039607071093567658")
          .setCustomId("yenile_" + interaction.user.id)
      )
      .addComponents(
        new Discord.ButtonBuilder()
          .setEmoji("1039607063443161158")
          .setLabel(" ")
          .setStyle(Discord.ButtonStyle.Danger)
          .setCustomId("clearMessageButton_" + interaction.user.id)
      );

    const zaman = db.get("botAcilis_");
    const date = zaman ? `<t:${Math.floor(zaman / 1000)}:R>` : "Az önce";
    const servers = client.guilds.cache.size;
    const members = client.guilds.cache.reduce((a, b) => a + b.memberCount, 0);
    const botsahip = config["sahip"] && config["sahip"].trim() ? `<@${config["sahip"].trim()}>` : `<@${interaction.guild.ownerId}>`;
    const website = isValidHttpUrl(config["website"]) ? config["website"].trim() : "Tokyo Manji Özel";

    const embed = new EmbedBuilder()
      .setColor(getMainColor())
      .setTitle(`⚜️ ${getBotName()} • Tokyo Manji İstatistikleri`)
      .setThumbnail(interaction.client.user.displayAvatarURL({ dynamic: true }))
      .addFields(
        { name: "👑 Toman Lideri", value: `${botsahip}`, inline: true },
        { name: "👥 Toplam Üye", value: `${members}`, inline: true },
        { name: "🌐 Panel / Site", value: `${website}`, inline: true },
        { name: "🏍️ Sunucular", value: `${servers}`, inline: true },
        { name: "📼 Bellek Kullanımı", value: `${(process.memoryUsage().heapUsed / 1024 / 512).toFixed(2)}MB`, inline: true },
        { name: "⏳ Açılma Süresi", value: `${date}`, inline: true },
        { name: "⏺️ Ping", value: `${client.ws.ping}ms`, inline: true }
      )
      .setFooter(getTomanFooter(client, interaction.guild));

    interaction.reply({ embeds: [embed], components: [row] });
  },
};
