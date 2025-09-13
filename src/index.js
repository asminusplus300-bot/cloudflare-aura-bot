export default {
  async scheduled(event, env, ctx) {
    const token = env.TELEGRAM_BOT_TOKEN;
    const channel = "@FantasyAiStudio";
    const now = new Date().getHours();

    let postTime = false;
    if ((now === 9 || now === 13)) {
      postTime = true;
    }

    if (postTime) {
      const imageUrls = await fetch("https://raw.githubusercontent.com/asminusplus300-bot/fantasy-ai-content/main/images.txt")
        .then(r => r.text())
        .then(t => t.split("\n").filter(Boolean));

      const batchSize = Math.floor(Math.random() * 16) + 5; // 5–20 фото
      const randomImages = imageUrls.sort(() => 0.5 - Math.random()).slice(0, batchSize);

      const caption = [
        "Аниме-богиня в огне",
        "Киберпанк соблазнительница",
        "Реалистичная модель в шёлке",
        "Фэнтези королева ночи",
        "Воительница будущего"
      ].join("\n");

      await fetch(`https://api.telegram.org/bot${token}/sendMediaGroup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: channel,
          media: randomImages.map(url => ({ type: "photo", media: url }))
        })
      });
    }
  },

  async fetch(request, env) {
    return new Response("AURA v5.0 запущен. Готов к автопостингу.");
  }
};
