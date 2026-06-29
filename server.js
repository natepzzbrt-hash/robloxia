const express = require('express');
const noblox = require('noblox.js');
const cors = require('cors');
const axios = require('axios');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());

let bots = [];
let proxies = [];

if (fs.existsSync('proxies.txt')) {
  proxies = fs.readFileSync('proxies.txt', 'utf8').split('\n').filter(p => p.trim());
}

app.post('/create-account', async (req, res) => {
  const { username, password } = req.body;
  console.log(`Creating account: ${username}`);
  res.json({ success: true, username });
});

app.post('/add-bot', async (req, res) => {
  const { cookie } = req.body;
  try {
    const client = await noblox.setCookie(cookie);
    const user = await noblox.getCurrentUser();
    bots.push({ name: user.Username, id: user.UserId });
    res.json({ success: true, name: user.Username });
  } catch (e) {
    res.json({ success: false, error: e.message });
  }
});

app.post('/join-game', (req, res) => res.json({success:true}));
app.post('/friend', (req, res) => res.json({success:true}));
app.post('/follow', (req, res) => res.json({success:true}));

app.get('/bots', (req, res) => res.json(bots));

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
