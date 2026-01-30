require("dotenv").config();

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { google } = require("googleapis");

const app = express();

app.use(cors({ origin: "http://localhost:3000" }));
app.use(bodyParser.json());

// OAuth client
const oauth2Client = new google.auth.OAuth2(
  process.env.GMAIL_CLIENT_ID,
  process.env.GMAIL_CLIENT_SECRET
);

// Attach refresh token
oauth2Client.setCredentials({
  refresh_token: process.env.GMAIL_REFRESH_TOKEN,
});

// Gmail API
const gmail = google.gmail({ version: "v1", auth: oauth2Client });

// Helper: create email
function createMessage(to, subject, text) {
  const message =
    `To: ${to}\r\n` +
    `Subject: ${subject}\r\n\r\n` +
    text;

  return Buffer.from(message)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

// Send email API
app.post("/send-email", async (req, res) => {
  try {
    const { to, subject, body } = req.body;

    if (!to || !subject || !body) {
      return res.status(400).json({ error: "Missing fields" });
    }

    const raw = createMessage(to, subject, body);

    await gmail.users.messages.send({
      userId: "me",
      requestBody: { raw },
    });

    res.json({ success: true });
  } catch (err) {
    console.error("GMAIL ERROR:", err);
    res.status(500).json({ success: false });
  }
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () =>
  console.log(`📧 Gmail backend running on port ${PORT}`)
);
