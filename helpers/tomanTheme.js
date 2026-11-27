const config = require("../config.json");

const TOMAN_COLORS = {
  GOLD: "#FFD700",
  BLACK: "#111111",
  CRIMSON: "#DC143C",
  DARK_GOLD: "#C5A000",
};

const MIKEY_QUOTES = [
  "Suçlu çağı ben başlatacağım. Toman, herkesin sırtını yaslayacağı çete olacak!",
  "Yorulduğunda arkana bakma, çünkü Toman'ın arkasında ben varım.",
  "Tokyo Manji Çetesi olarak yeni bir çağ başlatıyoruz!",
  "Önemli olan kaç kişi olduğun değil, yanında kimlerin durduğudur.",
  "Sadece güçle değil, yürekle ayakta kalırız. Bu Toman'ın kuralı.",
  "Dorayaki getiren varsa toplantı daha erken başlayabilir...",
  "Birimiz düşerse, bütün Toman oraya iner!",
];

function getBotName() {
  return config["bot-adi"] || "Mikey";
}

function getServerTag() {
  return (config.tema && config.tema.tag) || "TM";
}

function getMainColor() {
  return (config.tema && config.tema.renk) || TOMAN_COLORS.GOLD;
}

function getRandomMikeyQuote() {
  return MIKEY_QUOTES[Math.floor(Math.random() * MIKEY_QUOTES.length)];
}

function isValidHttpUrl(value) {
  if (!value || typeof value !== "string") return false;
  return /^https?:\/\/.+/i.test(value.trim());
}

function getInviteUrl(client) {
  if (isValidHttpUrl(config["bot-davet"])) return config["bot-davet"].trim();
  const botId = (client && client.user && client.user.id) || config["bot-id"];
  if (botId && /^\d{17,20}$/.test(String(botId).trim())) {
    return `https://discord.com/oauth2/authorize?client_id=${String(botId).trim()}&permissions=8&scope=bot+applications.commands`;
  }
  return null;
}

function getTomanFooter(client, guild) {
  const guildName = guild ? guild.name : (config.tema && config.tema.sunucuAdi) || "TOKYO MANJI";
  const iconURL =
    (guild && guild.iconURL({ dynamic: true })) ||
    (client && client.user && client.user.displayAvatarURL({ dynamic: true })) ||
    undefined;
  return {
    text: `${getBotName()} • ${guildName}`,
    iconURL,
  };
}

function applyImageIfConfigured(embed, imageKey) {
  const customUrl = config.tema && config.tema.gorseller && config.tema.gorseller[imageKey];
  if (isValidHttpUrl(customUrl)) {
    embed.setImage(customUrl.trim());
  }
  return embed;
}

module.exports = {
  TOMAN_COLORS,
  MIKEY_QUOTES,
  getBotName,
  getServerTag,
  getMainColor,
  getRandomMikeyQuote,
  isValidHttpUrl,
  getInviteUrl,
  getTomanFooter,
  applyImageIfConfigured,
};
