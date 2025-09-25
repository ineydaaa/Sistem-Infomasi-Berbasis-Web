const express = require('express');
const app = express();
const port = 3000;
const routing = require('./routes/routing');
app.use('/', routing);

app.use((req, res, next)=> {
    console.log('Time:', Date.now());
    next();
});

app.get('/',(req, res) => {
    res.send('Halo, ini adalah halaman pembuka!');
    res.send('Middleware sedang berjalan');
});

app.get('/home', (req, res) => {
    res.send('ini adalah halaman home!');
});

app.get('/api/users', (req, res) =>{
    res.send('ini adalah halaman user!');
});

app.get('/api/users/:userId', (req, res) => {
    const userId = req.params.userId;
    res.send(`Detail untuk pengguna ID: ${userId}`);
});

app.listen(port, () => {
    console.log(`Aplikasi berjalan di http://localhost:${port}`);
});