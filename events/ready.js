const { ActivityType, REST, Routes } = require('discord.js');
const config = require("../config.json");
const dbManager = require('../helpers/database');

module.exports = {
    name: 'clientReady',
    once: true,
    run: async (client) => {
        const rest = new REST({ version: "10" }).setToken(config.token);
        try {
            await rest.put(Routes.applicationCommands(client.user.id), {
                body: client.commands,
            });

            console.clear();
            console.log(`🏍️ | ${client.user.tag} (Manjiro Sano / Mikey) Aktif! Tokyo Manji Çetesi göreve hazır.`);
            dbManager.set("botAcilis_", Date.now());

            // Bot durumunu ayarla
            const status = dbManager.get('globalStatus') || config.durum || 'Tokyo Manji Çetesi | /yardım';
            client.user.setPresence({
                activities: [{ name: `${status}`, type: ActivityType.Watching }],
                status: 'online',
            });

            // Web kontrol panelini başlat
            if (config.panel) {
                try {
                    require('../dashboard/server')(client);
                    console.log(`[+] Toman Web kontrol paneli başlatıldı (Port: ${config.panel.port || 3000}).`);
                } catch (error) {
                    console.error('[x] Web kontrol paneli başlatılamadı:', error);
                }
            }

        } catch (error) {
            console.error('[x] Bot başlatılırken hata oluştu:', error);
        }
    }
};
