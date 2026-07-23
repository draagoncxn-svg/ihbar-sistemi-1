async function gonder() {
  const ad = document.getElementById("ad").value;
  const adres = document.getElementById("adres").value;
  const konu = document.getElementById("konu").value;
  const durum = document.getElementById("durum");

  durum.innerText = "⏳ Gönderiliyor...";

  const res = await fetch("/ihbar", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ ad, adres, konu })
  });

  const data = await res.json();

  if (data.ok) {
    durum.innerText = "✔ Gönderildi";
  } else {
    durum.innerText = "❌ Hata";
  }
}