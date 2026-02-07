const express = require('express');
const path = require('path');
const app = express();

app.use(express.urlencoded({ extended: true }));

// 2. ตั้งค่า EJS ให้เปิดไฟล์ .html ได้
app.engine('html', require('ejs').renderFile);
app.set('view engine', 'html');
app.set('views', path.join(__dirname, 'views')); 

const routes = require('./routes/index');
app.use('/', routes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});