const { EmbedBuilder, PermissionsBitField } = require("discord.js");
const { getBotName, getMainColor, isValidHttpUrl, applyImageIfConfigured } = require("../helpers/tomanTheme");

module.exports = {
  name: "duyuru",
  description: "Tokyo Manji Çetesi resmi duyurusu yayınlar!",
  type: 1,
  options: [
    {
      name: "başlık",
      description: "Duyuru başlığı",
      type: 3,
      required: true,
    },
    {
      name: "mesaj",
      description: "Duyuru metni (Alt satır için \\n kullanabilirsiniz)",
      type: 3,
      required: true,
    },
    {
      name: "kanal",
      description: "Duyuru kanalı (Boşsa #duyurular kanalı otomatik bulunur)",
      type: 7,
      required: false,
      channel_types: [0],
    },
    {
      name: "etiket",
      description: "Duyuruda etiketlenecek rol",
      type: 8,
      required: false,
    },
    {
      name: "görsel",
      description: "Duyuruya eklenecek görsel/GIF URL'si (isteğe bağlı)",
      type: 3,
      required: false,
    },
  ],

  run: async (client, interaction) => {
    if (
      !interaction.member.permissions.has(PermissionsBitField.Flags.ManageMessages) &&
      !interaction.member.permissions.has(PermissionsBitField.Flags.ManageGuild)
    ) {
      return interaction.reply({
        content: "❌ | Duyuru yayınlamak için `Mesajları Yönet` veya `Sunucuyu Yönet` yetkisine sahip olmalısın!",
        ephemeral: true,
      });
    }

    const baslik = interaction.options.getString("başlık");
    const mesaj = interaction.options.getString("mesaj").replaceAll("\\n", "\n");
    const etiketRol = interaction.options.getRole("etiket");
    const gorsel = interaction.options.getString("görsel");

    let hedefKanal = interaction.options.getChannel("kanal");
    if (!hedefKanal) {
      hedefKanal =
        interaction.guild.channels.cache.find(
          (c) => c.type === 0 && c.name.toLowerCase().includes("duyuru")
        ) || interaction.channel;
    }

    const embed = new EmbedBuilder()
      .setColor(getMainColor())
      .setAuthor({
        name: `${getBotName()} • Resmi Duyuru`,
        iconURL: client.user.displayAvatarURL({ dynamic: true }),
      })
      .setTitle(`⚜️ ${baslik}`)
      .setDescription(mesaj)
      .setThumbnail(interaction.guild.iconURL({ dynamic: true }) || undefined)
      .setFooter({
        text: `${interaction.user.tag} tarafından yayınlandı • Tokyo Manji`,
        iconURL: interaction.user.displayAvatarURL({ dynamic: true }),
      })
      .setTimestamp();

    if (isValidHttpUrl(gorsel)) {
      embed.setImage(gorsel.trim());
    } else {
      applyImageIfConfigured(embed, "duyuru");
    }

    const content = etiketRol ? `${etiketRol}` : undefined;
    await hedefKanal.send({ content, embeds: [embed] });

    return interaction.reply({
      content: `✅ | Duyuru ${hedefKanal} kanalına gönderildi!`,
      ephemeral: true,
    });
  },
};
