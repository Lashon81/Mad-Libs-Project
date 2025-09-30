const express = require ('express');
const app = express();
const PORT = 3000

app.use(express.static('public'))

app.get('/create-mad-libs',(req,res) =>{
    const Color = req.query.colorCandle;
    const Scents = req.query.candleScentScents;
    const Ounce = req.query.ounceOfcandle;
    const Wick = req.query.typeOfWick;
    const Shape = req.query.shapeOfCandle;
    const Quantity = req.query.numberOfcandles;


    // Access form data here
    console.log('Form submitted!');
    res.send('');
});

app.listen(PORT)

