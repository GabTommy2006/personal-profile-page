const path = require('node:path');
const express = require('express');
const profile = require('./data/profile');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, '..', 'public')));
app.get('/', (req, res) => res.render('index', { profile }));

const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log('Trang profile đang chạy tại http://localhost:' + port));
