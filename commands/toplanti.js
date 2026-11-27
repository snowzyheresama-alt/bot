const { EmbedBuilder, PermissionsBitField, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");
const db = require("croxydb");
const { getBotName, getMainColor, applyImageIfConfigured } = require("../helpers/tomanTheme");

module.exports = {
  name: "toplantı",
  description: "Tokyo Manji Çetesi toplantı çağrısı başlatır!",
  type: 1,
  options: [
    {
      name: "konu",
      description: "Toplantının konusu / gündemi nedir?",
      type: 3,
      required: true,
    },
    {
      name: "zaman",
      description: "Toplantı ne zaman yapılacak? (Örn: Bugün 21:00)",
      type: 3,
      required: true,
    },
    {
      name: "kanal",
      description: "Duyurunun atılacağı kanal (Boşsa #toplantı kanalı otomatik bulunur)",
      type: 7,
      required: false,
      channel_types: [0],
    },
    {
      name: "etiket",
      description: "Çağrıda etiketlenecek rol (Örn: Toman Member)",
      type: 8,
      required: false,
    },
    {
      name: "ses-kanalı",
      description: "Toplantının yapılacağı ses kanalı",
      type: 7,
      required: false,
      channel_types: [2],
    },
  ],

  run: async (client, interaction) => {
    if (
      !interaction.member.permissions.has(PermissionsBitField.Flags.ManageMessages) &&
      !interaction.member.permissions.has(PermissionsBitField.Flags.ManageGuild)
    ) {
      return interaction.reply({
        content: "❌ | Toplantı çağrısı yapmak için `Mesajları Yönet` veya `Sunucuyu Yönet` yetkisine sahip olmalısın!",
        ephemeral: true,
      });
    }

    const konu = interaction.options.getString("konu");
    const zaman = interaction.options.getString("zaman");
    const etiketRol = interaction.options.getRole("etiket");
    const sesKanali = interaction.options.getChannel("ses-kanalı");

    let hedefKanal = interaction.options.getChannel("kanal");
    if (!hedefKanal) {
      hedefKanal =
        interaction.guild.channels.cache.find(
          (c) => c.type === 0 && c.name.toLowerCase().includes("toplantı")
        ) ||
        interaction.guild.channels.cache.find(
          (c) => c.type === 0 && c.name.toLowerCase().includes("toplanti")
        ) ||
        interaction.channel;
    }

    const embed = new EmbedBuilder()
      .setColor(getMainColor())
      .setAuthor({
        name: `${getBotName()} • Tokyo Manji Toplantı Çağrısı`,
        iconURL: client.user.displayAvatarURL({ dynamic: true }),
      })
      .setTitle("🏍️ TOKYO MANJİ ÇETESİ — TOPLANTI BAŞLIYOR!")
      .setDescription(
        `> *\"Herkes Musashi Tapınağı'na toplansın! Toman toplanıyor!\"*\n\n` +
        `📌 **Gündem:** ${konu}`
      )
      .addFields(
        { name: "⏰ Zaman", value: zaman, inline: true },
        { name: "👑 Çağıran", value: `${interaction.user}`, inline: true },
        { name: "🔊 Toplantı Yeri", value: sesKanali ? `${sesKanali}` : "Duyuruda belirtilecek", inline: true },
        { name: "✅ Katılacaklar (0)", value: "Henüz katılım yok. Aşağıdaki butona bas!", inline: false }
      )
      .setThumbnail(interaction.guild.iconURL({ dynamic: true }) || client.user.displayAvatarURL({ dynamic: true }))
      .setFooter({
        text: `${interaction.guild.name} • Tokyo Manji Çetesi`,
        iconURL: interaction.guild.iconURL({ dynamic: true }) || undefined,
      })
      .setTimestamp();

    applyImageIfConfigured(embed, "toplanti");

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId("toman_toplanti_katil")
        .setLabel("Katılıyorum")
        .setEmoji("🏍️")
        .setStyle(ButtonStyle.Success),
      new ButtonBuilder()
        .setCustomId("toman_toplanti_mazeret")
        .setLabel("Katılamayacağım")
        .setEmoji("❌")
        .setStyle(ButtonStyle.Secondary)
    );

    const content = etiketRol ? `${etiketRol} — Toman Toplantı Çağrısı!` : undefined;
    const sentMsg = await hedefKanal.send({ content, embeds: [embed], components: [row] });

    db.set(`tomanToplanti_${sentMsg.id}`, {
      konu,
      zaman,
      cagiran: interaction.user.id,
      katilanlar: [],
      mazeretler: [],
    });

    return interaction.reply({
      content: `✅ | Toplantı çağrısı ${hedefKanal} kanalına gönderildi!`,
      ephemeral: true,
    });
  },
};
