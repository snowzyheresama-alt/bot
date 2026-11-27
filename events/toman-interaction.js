const { EmbedBuilder } = require("discord.js");
const db = require("croxydb");
const { getMainColor } = require("../helpers/tomanTheme");

module.exports = {
  name: "interactionCreate",
  run: async (client, interaction) => {
    if (!interaction.isButton()) return;
    if (
      interaction.customId !== "toman_toplanti_katil" &&
      interaction.customId !== "toman_toplanti_mazeret"
    ) {
      return;
    }

    const data = db.get(`tomanToplanti_${interaction.message.id}`);
    if (!data) {
      return interaction.reply({
        content: "❌ | Bu toplantı kaydı artık aktif değil.",
        ephemeral: true,
      });
    }

    const userId = interaction.user.id;
    data.katilanlar = Array.isArray(data.katilanlar) ? data.katilanlar : [];
    data.mazeretler = Array.isArray(data.mazeretler) ? data.mazeretler : [];

    if (interaction.customId === "toman_toplanti_katil") {
      data.mazeretler = data.mazeretler.filter((id) => id !== userId);
      if (data.katilanlar.includes(userId)) {
        data.katilanlar = data.katilanlar.filter((id) => id !== userId);
      } else {
        data.katilanlar.push(userId);
      }
    } else {
      data.katilanlar = data.katilanlar.filter((id) => id !== userId);
      if (data.mazeretler.includes(userId)) {
        data.mazeretler = data.mazeretler.filter((id) => id !== userId);
      } else {
        data.mazeretler.push(userId);
      }
    }

    db.set(`tomanToplanti_${interaction.message.id}`, data);

    const oldEmbed = interaction.message.embeds[0];
    if (!oldEmbed) return interaction.deferUpdate();

    const updatedEmbed = EmbedBuilder.from(oldEmbed).setColor(getMainColor());
    const katilanText =
      data.katilanlar.length > 0
        ? data.katilanlar.map((id) => `<@${id}>`).join(", ").slice(0, 1000)
        : "Henüz katılım yok. Aşağıdaki butona bas!";

    const mazeretText =
      data.mazeretler.length > 0
        ? data.mazeretler.map((id) => `<@${id}>`).join(", ").slice(0, 1000)
        : null;

    const baseFields = (oldEmbed.fields || []).filter(
      (f) => !f.name.startsWith("✅ Katılacaklar") && !f.name.startsWith("📝 Mazeretli")
    );

    baseFields.push({
      name: `✅ Katılacaklar (${data.katilanlar.length})`,
      value: katilanText,
      inline: false,
    });

    if (mazeretText) {
      baseFields.push({
        name: `📝 Mazeretli (${data.mazeretler.length})`,
        value: mazeretText,
        inline: false,
      });
    }

    updatedEmbed.setFields(baseFields);

    await interaction.update({ embeds: [updatedEmbed] });
  },
};
