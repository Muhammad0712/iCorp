import express from "express";
import axios from "axios";

const app = express();
app.use(express.json());

let storedPart1 = null;
let pendingPart2 = null;

app.post("/start", async (req, res) => {
  try {
    const { msg, url } = req.body;
    const response = await axios.post("https://test.icorp.uz/interview.php", {
      msg,
      url
    });

    const part1 = response.data.part1 || response.data.code || response.data;
    console.log("1-qism keldi:", part1);
    storedPart1 = part1;
    if (pendingPart2) {
      const fullCode = storedPart1 + pendingPart2;
      console.log("🧩 To‘liq kod:", fullCode);

      const getResponse = await axios.get(
        `https://test.icorp.uz/interview.php?code=${fullCode}`
      );
      console.log("✅ Yakuniy javob:", getResponse.data);
      pendingPart2 = null;
    }
    res.json({ message: "1-qism keldi ✅", part1 });
  } catch (error) {
    console.error("Xato:", error.message);
    res.status(500).json({ error: "Xato (start)" });
  }
});

app.all("/callback", async (req, res) => {
  try {
    const codePart2 = req.body?.part2 || req.query?.part2;
    console.log("2-qism keldi:", codePart2);

    if (!storedPart1) {
      console.log("1-qism hali kelmadi — 2-qismni vaqtincha saqlayapmiz");
      pendingPart2 = codePart2;
      return res.send("2-qism vaqtincha saqlandi");
    }

    const fullCode = storedPart1 + codePart2;
    console.log("🧩 To‘liq kod:", fullCode);

    const getResponse = await axios.get(
      `https://test.icorp.uz/interview.php?code=${fullCode}`
    );
    console.log("Yakuniy javob:", getResponse.data);

    res.json({
      message: "Tugadi",
      fullCode,
      finalMessage: getResponse.data
    });
  } catch (error) {
    console.error("Xato:", error.message);
    res.status(500).json({ error: "Xato" });
  }
});

app.listen(3000, () => {
  console.log("🚀 Server ishga tushdi: http://localhost:3000");
});
