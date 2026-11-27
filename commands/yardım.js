const { EmbedBuilder } = require("discord.js");
const Discord = require("discord.js");
const config = require("../config.json");
const { getBotName, getMainColor, getInviteUrl, isValidHttpUrl, getRandomMikeyQuote, applyImageIfConfigured } = require("../helpers/tomanTheme");

module.exports = {
  name: "yardım",
  description: "Mikey botunun Tokyo Manji yardım menüsünü açar!",
  type: 1,
  options: [],

  run: async (client, interaction) => {
    const inviteUrl = getInviteUrl(client);
    const supportUrl = isValidHttpUrl(config["desteksunucusu"]) ? config["desteksunucusu"].trim() : null;

    const links = [];
    if (inviteUrl) links.push(`> 🏍️ **Botun davet linki: [Tıkla](${inviteUrl})**`);
    if (supportUrl) links.push(`> ⚔️ **Toman sunucusu: [Tıkla](${supportUrl})**`);

    const linksSection = links.length > 0 ? `\n\n**Bağlantılar**\n${links.join("\n")}` : "";

    const embed = new EmbedBuilder()
      .setAuthor({
        name: `${getBotName()} • Tokyo Manji Yardım Menüsü`,
        iconURL: client.user.displayAvatarURL({ dynamic: true }),
      })
      .setTitle("⚜️ Hangi komutlar hakkında bilgi almak istiyorsan butona bas!")
      .setDescription(
        `> *\"${getRandomMikeyQuote()}\"*\n\n` +
        `⚔️ **Tokyo Manji Çetesi** için özel hazırlanmış komutlara aşağıdaki kategorilerden ulaşabilirsin.${linksSection}`
      )
      .setThumbnail(client.user.displayAvatarURL({ dynamic: true }))
      .setColor(getMainColor())
      .setFooter({ text: `${interaction.guild.name} • Manjiro Sano`, iconURL: interaction.guild.iconURL({ dynamic: true }) || undefined });

    applyImageIfConfigured(embed, "yardim");

    const row1 = new Discord.ActionRowBuilder()
      .addComponents(
        new Discord.ButtonBuilder()
          .setEmoji("🛡")
          .setLabel("Moderasyon")
          .setStyle(Discord.ButtonStyle.Primary)
          .setCustomId("moderasyon_" + interaction.user.id)
      )
      .addComponents(
        new Discord.ButtonBuilder()
          .setEmoji("🧾")
          .setLabel("Kayıt")
          .setStyle(Discord.ButtonStyle.Primary)
          .setCustomId("kayıt_" + interaction.user.id)
      )
      .addComponents(
        new Discord.ButtonBuilder()
          .setEmoji("👤")
          .setLabel("Kullanıcı")
          .setStyle(Discord.ButtonStyle.Primary)
          .setCustomId("kullanıcı_" + interaction.user.id)
      )
      .addComponents(
        new Discord.ButtonBuilder()
          .setEmoji("⚙")
          .setLabel("Sistemler")
          .setStyle(Discord.ButtonStyle.Primary)
          .setCustomId("sistemler_" + interaction.user.id)
      );

    const row2 = new Discord.ActionRowBuilder()
      .addComponents(
        new Discord.ButtonBuilder()
          .setLabel("Tokyo Manji")
          .setStyle(Discord.ButtonStyle.Secondary)
          .setEmoji("🏍️")
          .setCustomId("toman_" + interaction.user.id)
      )
      .addComponents(
        new Discord.ButtonBuilder()
          .setLabel("Koruma")
          .setStyle(Discord.ButtonStyle.Primary)
          .setEmoji("🔐")
          .setCustomId("korumasystem_" + interaction.user.id)
      )
      .addComponents(
        new Discord.ButtonBuilder()
          .setLabel("Ana Sayfa")
          .setStyle(Discord.ButtonStyle.Success)
          .setEmoji("🏠")
          .setDisabled(true)
          .setCustomId("anasayfa_" + interaction.user.id)
      )
      .addComponents(
        new Discord.ButtonBuilder()
          .setEmoji("1039607063443161158")
          .setLabel(" ")
          .setStyle(Discord.ButtonStyle.Danger)
          .setCustomId("clearMessageButton_" + interaction.user.id)
      );

    interaction.reply({ embeds: [embed], components: [row1, row2] });
  },
};
