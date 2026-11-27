const { ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder, EmbedBuilder } = require("discord.js");
const db = require("croxydb");
const { getMainColor, getServerTag, getBotName } = require("../helpers/tomanTheme");

module.exports = {
  name: "interactionCreate",
  run: async (client, interaction) => {
    if (interaction.isButton()) {
        const kayitsistemi = db.fetch(`kayıtsistemi_${interaction.guild.id}`);
        if (!kayitsistemi) return;

        if (interaction.customId === "kizkayit" || interaction.customId === "erkekkayit") {
            const kayityetkilisi = kayitsistemi.kayityetkilisi;
    
            if (!interaction.member.roles.cache.has(kayityetkilisi)) {
                return interaction.reply({ content: '❌ | Bu butonu kullanmak için kayıt yetkilisi rolüne sahip olmalısın!', ephemeral: true });
            }
            
            const kayitmodel = new ModalBuilder()
                .setCustomId(interaction.customId === "kizkayit" ? 'kizkayitform' : 'erkekkayitform')
                .setTitle('Tokyo Manji — Kayıt Menüsü');

            const isim = new TextInputBuilder()
                .setCustomId('kayitisim')
                .setLabel('İsim')
                .setStyle(TextInputStyle.Short)
                .setMinLength(2)
                .setPlaceholder('Üyenin ismi nedir?')
                .setRequired(true);

            const yas = new TextInputBuilder()
                .setCustomId('kayityas')
                .setLabel('Yaş')
                .setStyle(TextInputStyle.Short)
                .setMinLength(1)
                .setPlaceholder('Üyenin yaşı kaç?')
                .setRequired(true);

            const kayitisimrow = new ActionRowBuilder().addComponents(isim);
            const kayityasrow = new ActionRowBuilder().addComponents(yas);
            kayitmodel.addComponents(kayitisimrow, kayityasrow);

            await interaction.showModal(kayitmodel);
        }
    } else if (interaction.isModalSubmit()) {
        const kayitsistemi = db.fetch(`kayıtsistemi_${interaction.guild.id}`);
        if (!kayitsistemi) return;

        if (interaction.customId === 'kizkayitform' || interaction.customId === 'erkekkayitform') {
            const kayitisims = interaction.fields.getTextInputValue("kayitisim");
            const kayityass = interaction.fields.getTextInputValue('kayityas');

            const hedefUye = interaction.message.mentions.members.first(); 

            if (!hedefUye) {
                return interaction.reply({ content: "❌ | Kayıt yapılacak üye bulunamadı.", ephemeral: true });
            }

            const tag = db.get(`ototag_${interaction.guild.id}`) || getServerTag();
            const yeniIsim = `${tag} ${kayitisims} | ${kayityass}`;
            hedefUye.setNickname(yeniIsim).catch(() => {});

            const rol = interaction.customId === 'kizkayitform' ? kayitsistemi.kızrol : kayitsistemi.erkekrol;
            const kayıtsız = kayitsistemi.kayıtsızrol;

            hedefUye.roles.remove(kayıtsız).catch(() => {});
            hedefUye.roles.add(rol).catch(() => {});
            db.set(`uye_${hedefUye.id}`, { isim: kayitisims, yas: kayityass, tag });

            const onayEmbed = new EmbedBuilder()
                .setColor(getMainColor())
                .setTitle("⚜️ Tokyo Manji — Kayıt Tamamlandı!")
                .setDescription(
                    `🏍️ | ${hedefUye} başarıyla **${interaction.guild.name}** saflarına katıldı!\n\n` +
                    `• **Yeni İsim:** \`${yeniIsim}\`\n` +
                    `• **Verilen Rol:** <@&${rol}>\n` +
                    `• **Kayıt Eden:** ${interaction.user}`
                )
                .setFooter({ text: `${getBotName()} • Toman Kayıt`, iconURL: interaction.guild.iconURL({ dynamic: true }) || undefined })
                .setTimestamp();

            interaction.reply({ embeds: [onayEmbed], ephemeral: true });
        }
    }
  }
};
