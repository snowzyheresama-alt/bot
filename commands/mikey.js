const { EmbedBuilder } = require("discord.js");
const { getBotName, getMainColor, getRandomMikeyQuote } = require("../helpers/tomanTheme");

module.exports = {
  name: "mikey",
  description: "Manjiro Sano (Mikey) ile etkileşime geçersin!",
  type: 1,
  options: [
    {
      name: "eylem",
      description: "Mikey ne yapsın?",
      type: 3,
      required: false,
      choices: [
        { name: "Toman Sözü Söyle", value: "soz" },
        { name: "Dorayaki İkram Et", value: "dorayaki" },
        { name: "Üyeyi Toman'a Selamla", value: "selam" },
      ],
    },
    {
      name: "üye",
      description: "Selamlanacak veya çağrılacak üye (isteğe bağlı)",
      type: 6,
      required: false,
    },
  ],

  run: async (client, interaction) => {
    const eylem = interaction.options.getString("eylem") || "soz";
    const hedef = interaction.options.getUser("üye") || interaction.user;

    let title = `🏍️ ${getBotName()} (Manjiro Sano)`;
    let description = `> *\"${getRandomMikeyQuote()}\"*`;

    if (eylem === "dorayaki") {
      title = "🥞 Mikey & Dorayaki";
      description =
        hedef.id === interaction.user.id
          ? `**${interaction.user.username}**, Mikey'e bir dorayaki uzattı!\n\n> *\"Ooh, dorayaki! Tamam, bugünkü bölük işlerini sen halledersin o zaman.\"* 😋`
          : `**${interaction.user.username}**, ${hedef} ile birlikte Mikey'e dorayaki ikram etti!\n\n> *\"İkiniz de Toman'ın en sağlam üyelerindensiniz.\"* 🥞`;
    } else if (eylem === "selam") {
      title = "⚔️ Tokyo Manji Selamı";
      description = `**Mikey**, ${hedef} karşısına geçti ve gülümsedi:\n\n> *\"Hey ${hedef.username}, Toman'a hoş geldin. Yorulduğunda arkana bakma, arkanda biz varız.\"* 🏍️`;
    }

    const embed = new EmbedBuilder()
      .setColor(getMainColor())
      .setTitle(title)
      .setDescription(description)
      .setThumbnail(client.user.displayAvatarURL({ dynamic: true }))
      .setFooter({
        text: `${interaction.guild.name} • Tokyo Manji Çetesi`,
        iconURL: interaction.guild.iconURL({ dynamic: true }) || undefined,
      })
      .setTimestamp();

    return interaction.reply({ embeds: [embed] });
  },
};
