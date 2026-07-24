const express = require("express");
const axios = require("axios");

const app = express();

app.use(express.json());
app.use(express.static("public"));

const WEBHOOK = "https://discord.com/api/webhooks/1530169137219768490/iaG4bMvBaaw2b3LyO9KOdfVmdSIa3yh3aqT3ECvCVbZRRCfSNO0WHqwObyqKHNph2pb_";

app.post("/ihbar", async (req, res) => {
  const { ad, adres, konu } = req.body;

  try {
    const response = await axios.post(WEBHOOK, {
      username: "🚨 İHBAR SİSTEMİ",
      embeds: [
        {
          title: "🚨 YENİ İHBAR",
          color: 0x00ffe1,
          fields: [
            { name: "👤 KİŞİ", value: ad || "Yok", inline: true },
            { name: "📍 ADRES", value: adres || "Yok", inline: true },
            { name: "📌 KONU", value: konu || "Yok" }
          ],
          timestamp: new Date().toISOString()
        }
      ]
    });

    console.log("Discord OK:", response.status);
    res.json({ ok: true });

  } catch (err) {
    console.log("DETAY HATA:", err.response?.data || err.message);
    res.status(500).json({ ok: false });
  }
});


// 🔥 TEST ENDPOINT
app.get("/test", async (req, res) => {
  try {
    await axios.post(WEBHOOK, { content: "TEST MESAJI" });
    res.send("gitti");
  } catch (err) {
    console.log("TEST HATA:", err.response?.data || err.message);
    res.send("hata");
  }
});


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server ${PORT} portunda çalışıyor`);
});