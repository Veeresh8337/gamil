import express from "express";
import { google } from "googleapis";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const oauth2Client = new google.auth.OAuth2(
  process.env.CLIENT_ID,
  process.env.CLIENT_SECRET,
  "http://localhost:5000/auth/google/callback" // your redirect URL
);

const scopes = [
  "https://www.googleapis.com/auth/gmail.readonly"
];

// 👉 This route generates the Google OAuth URL
app.get("/auth/google", (req, res) => {
  const authUrl = oauth2Client.generateAuthUrl({
    access_type: "offline",
    scope: scopes,
    prompt: "consent",
  });

  console.log("Generated OAuth URL:", authUrl);
  res.send(`<a href="${authUrl}">Click here to login with Google</a>`);
});

// 👉 Google redirects here after login
app.get("/auth/google/callback", async (req, res) => {
  const code = req.query.code;

  const { tokens } = await oauth2Client.getToken(code);
  oauth2Client.setCredentials(tokens);

  console.log("TOKENS:", tokens);

  res.send("OAuth Success! Gmail connected.");
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
