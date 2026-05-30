const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json()); 

app.get('/', (req, res) => {
  res.send(`
    <div style="font-family: sans-serif; text-align: center; margin-top: 50px;">
      <h1 style="color: #2563eb;">Backend INKINDO Jatim Aktif! &#9989;</h1>
      <p style="color: #475569;">Layanan server berjalan dengan normal pada port 5000.</p>
      <a href="/api/test" style="display: inline-block; padding: 10px 20px; background: #10b981; color: white; text-decoration: none; border-radius: 8px; margin-top: 20px; font-weight: bold;">Cek Status Data API</a>
    </div>
  `);
});

app.get('/api/test', (req, res) => {
  res.json({ status: "success", message: "API Backend INKINDO Jatim berhasil terhubung!" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});
