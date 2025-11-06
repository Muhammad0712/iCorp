import express from "express";
import axios from "axios";

const app = express();
app.use(express.json());

// 🔹 1. POST orqali test API'ga so‘rov yuboramiz
app.post("/start", async (req, res) => {
  try {
    const { msg, url } = req.body;

    // 1. POST to API
    const postResponse = await axios.post("https://test.icorp.uz/interview.php", {
      msg,
      url
    });

    const part1 = postResponse.data.code || postResponse.data; // birinchi qism
    console.log("1-qism keldi:", part1);

    res.json({
      message: "POST yuborildi. Endi ikkinchi qismni kutyapmiz.",
      part1
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Xato yuz berdi" });
  }
});

let storedPart1 = "";
app.post("/callback", async (req, res) => {
  try {
    const { codePart2 } = req.body;

    console.log("2-qism keldi:", codePart2);
    
    const fullCode = storedPart1 + codePart2;

    const getResponse = await axios.get(
      `https://test.icorp.uz/interview.php?code=${fullCode}`
    );

    console.log("Natija:", getResponse.data);

    res.json({
      message: "Tugadi ✅",
      fullCode,
      finalMessage: getResponse.data
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Callbackda xato yuz berdi" });
  }
});

app.listen(3000, () => {
  console.log("🚀 Server ishlamoqda: http://localhost:3000");
});
