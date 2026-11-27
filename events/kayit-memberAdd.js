const { EmbedBuilder, ButtonBuilder, ActionRowBuilder, ButtonStyle } = require("discord.js");
const db = require("croxydb");
const config = require("../config.json");
const { getMainColor, getServerTag, getBotName, getRandomMikeyQuote } = require("../helpers/tomanTheme");

module.exports = {
  name: "guildMemberAdd",
  run: async (client, member) => {
    const kayitSistemi = db.fetch(`kayıtsistemi_${member.guild.id}`);
    if (!kayitSistemi) return;

    const kayıtsız = member.guild.roles.cache.get(kayitSistemi.kayıtsızrol);
    if (!kayıtsız) return;

    const tag = db.get(`ototag_${member.guild.id}`) || getServerTag();
    member.setNickname(`${tag} | İsim | Yaş`).catch(() => {});
    member.roles.add(kayıtsız).catch(() => {});
    
    const kayıtKanalı = member.guild.channels.cache.get(kayitSistemi.kayıtkanal);
    if (!kayıtKanalı) return;

    const ownerId = config["sahip"] && config["sahip"].trim() ? config["sahip"].trim() : member.guild.ownerId;
    const kayıtMesajı = new EmbedBuilder()
      .setColor(getMainColor())
      .setTitle(`⚜️ ${member.guild.name} — Toman Kayıt Kapısı`)
      .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
      .setDescription(
        `Hoş geldin ${member}! **Tokyo Manji Çetesi** saflarına katılmak için yetkililerimizin seni kaydetmesini bekle.\n\n` +
        `> *\"${getRandomMikeyQuote()}\"*\n\n` +
        `👑 **Lider:** <@${ownerId}>\n` +
        `🏷️ **Çete Tagı:** \`${tag}\``
      )
      .setFooter({ text: `${getBotName()} • Kayıt Sistemi`, iconURL: member.guild.iconURL({ dynamic: true }) || undefined });

    const kızButonu = new ButtonBuilder()
      .setCustomId("kizkayit")
      .setLabel("Kız Kayıt")
      .setStyle(ButtonStyle.Success);

    const erkekButonu = new ButtonBuilder()
      .setCustomId("erkekkayit")
      .setLabel("Erkek Kayıt")
      .setStyle(ButtonStyle.Primary);

    const row = new ActionRowBuilder().addComponents(kızButonu, erkekButonu);

    kayıtKanalı.send({
      content: `🏍️ Hoş geldin, ${member}!`,
      embeds: [kayıtMesajı],
      components: [row]
    }).catch(() => {});
  }
};
