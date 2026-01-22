const express = require("express");
const fetch = require("node-fetch");

const app = express();
app.use(express.json());

const BOT_TOKEN = process.env.BOT_TOKEN;
const CHANNEL = process.env.CHANNEL_USERNAME; // @channelname

app.post("/check", async (req, res) => {
  const userId = req.body.user_id;

  if (!userId) {
    return res.json({ subscribed: false });
  }

  try {
    const url = `https://api.telegram.org/bot${BOT_TOKEN}/getChatMember?chat_id=${CHANNEL}&user_id=${userId}`;
    const response = await fetch(url);
    const data = await response.json();

    const status = data?.result?.status;
    const ok = ["member", "administrator", "creator"].includes(status);

    return res.json({ subscribed: ok });
  } catch (e) {
    return res.json({ subscribed: false });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server started"));
