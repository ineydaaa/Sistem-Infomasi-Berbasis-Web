const express = require('express');
const router = express.Router();


router.get('/', (req, res) => {
    res.send('Selamat Datang..!');
});

router.get('/home', (req, res) => {
    res.send('Halaman Beranda (Home)!');
});

router.get('/profil', (req, res) => {
    res.send('Halaman profil!');
});

router.get('/user/snack', (req, res) =>{
    res.send('Halaman Produk snack!');
});
router.get('/user/drink', (req, res) =>{
    res.send('Halaman Soft Drink!');
});

router.get('/user/snack/:id', (req, res) => {
    const snackId = req.params.id;
    res.send(`Halaman Produk Snack Id: ${snackId}`);
});

router.get('/user/drink/:id', (req, res) => {
    const drinkId = req.params.id;
    res.send(`Halaman Produk Drink Id:  ${drinkId}`);
});


module.exports = router;