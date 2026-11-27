const { EmbedBuilder, ButtonBuilder, ActionRowBuilder } = require("discord.js");
const config = require("../config.json");
const { getBotName, getInviteUrl, isValidHttpUrl, getMainColor, getRandomMikeyQuote } = require("../helpers/tomanTheme");

module.exports = {
  name: "davet",
  description: "Mikey botunun davet ve bilgi bağlantılarını gösterir.",
  type: 1,
  options: [],

  run: async (client, interaction) => {
    const botName = getBotName();
    const inviteUrl = getInviteUrl(client);
    const supportUrl = isValidHttpUrl(config["desteksunucusu"]) ? config["desteksunucusu"].trim() : null;

    const components = [];
    if (inviteUrl) {
      components.push(
        new ButtonBuilder()
          .setLabel("Botu Davet Et")
          .setStyle("Link")
          .setEmoji("🏍️")
          .setURL(inviteUrl)
      );
    }
    if (supportUrl) {
      components.push(
        new ButtonBuilder()
          .setLabel("Toman Sunucusu")
          .setStyle("Link")
          .setEmoji("⚔️")
          .setURL(supportUrl)
      );
    }

    const embed = new EmbedBuilder()
      .setAuthor({
        name: `Selam, ben ${botName} (Manjiro Sano)!`,
        iconURL: interaction.client.user.displayAvatarURL({ dynamic: true }),
      })
      .setTitle(`⚜️ Tokyo Manji Çetesi • ${botName}`)
      .setDescription(
        `> *\"${getRandomMikeyQuote()}\"*\n\n🏍️ | **${interaction.guild.name}** için özel olarak hazırlanmış Tokyo Manji Çetesi botuyum!`
      )
      .setThumbnail(interaction.client.user.displayAvatarURL({ dynamic: true, size: 256 }))
      .setColor(getMainColor())
      .setTimestamp()
      .setFooter({
        text: `${interaction.user.tag} tarafından istendi • Toman`,
        iconURL: interaction.user.displayAvatarURL({ dynamic: true }),
      });

    const payload = { embeds: [embed] };
    if (components.length > 0) {
      payload.components = [new ActionRowBuilder().addComponents(...components)];
    }

    interaction.reply(payload);
  },
};
