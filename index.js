const express = require("express");
const axios = require("axios");

const app = express();

app.use(express.json());
app.use(express.static("public"));

const WEBHOOK = "https://discord.com/api/webhooks/1530169137219768490/iaG4bMvBaaw2b3LyO9KOdfVmdSIa3yh3aqT3ECvCVbZRRCfSNO0WHqwObyqKHNph2pb_"
app.post("/ihbar", async (req, res) => {
  const { ad, adres, konu } = req.body;

  try {
    await axios.post(WEBHOOK, {
      username: "🚨 İHBAR SİSTEMİ",
      avatar_url: "https://cdn-icons-png.flaticon.com/512/1828/1828843.png",
      embeds: [
        {
          title: "🚨 YENİ İHBAR",
          color: 0x00ffe1,
          fields: [
            {
              name: "👤 KİŞİ",
              value: `\`\`\`${ad || "Belirtilmedi"}\`\`\``,
              inline: true
            },
            {
              name: "📍 ADRES",
              value: `\`\`\`${adres || "Belirtilmedi"}\`\`\``,
              inline: true
            },
            {
              name: "📌 KONU",
              value: `\`\`\`${konu || "Belirtilmedi"}\`\`\``
            }
          ],
          footer: {
            text: "ULTRA PANEL"
          },
          timestamp: new Date().toISOString()
        }
      ]
    });

    res.json({ ok: true });

  } catch (err) {
    console.log("Webhook Hatası:", err.message);
    res.status(500).json({ ok: false });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server ${PORT} portunda çalışıyor`);
});