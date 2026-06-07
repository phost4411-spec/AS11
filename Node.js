const express = require('express');
const app = express();
const cors = require('cors');

app.use(cors());
app.use(express.json());

// مخزن مؤقت للمواقع في الذاكرة (سريع جداً وخالٍ من التعقيد)
let playerData = {
  "placeholder": { x: 0, y: 0, z: 0 }
};

// رابط يستقبله ربلوكس لتحديث المواقع
app.put('/update-voice', (req, res) => {
    playerData = req.body;
    res.json({ success: true });
});

// رابط يستقبله الموقع لقراءة المواقع والأسماء
app.get('/get-voice', (req, res) => {
    res.json(playerData);
});

// تشغيل السيرفر
const listener = app.listen(process.env.PORT || 3000, () => {
    console.log('Your app is listening on port ' + listener.address().port);
});
