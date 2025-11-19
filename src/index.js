const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.send('Hello Anhelina!')
})
const furnitureStore = [
    {
        id: 1,
        name: 'Chair',
        price: 20,
        color: 'red',
        count: 5
    },
    {
        id: 2,
        name: 'Sofa',
        price: 20,
        color: 'red',
        count: 5
    },
    {
        id: 3,
        name: 'Table',
        price: 20,
        color: 'red',
        count: 5
    }

]
app.get('/furnitures', (req, res) => {
    res.json(furnitureStore)
})
app.get('/furnitures/id/:id', (req, res) => {
    const id = req.params.id;
    const furniture = furnitureStore.find(item => item.id === parseInt(id));
    if (furniture) {
        res.json(furniture);
    } else {
        res.status(404).send('Furniture not found');
    }


})
app.get('/furnitures/query', (req, res) => {
    const name = req.query.name.toLowerCase();
    const furniture = furnitureStore.find(item => item.name.toLowerCase().includes(name));
    if (furniture) {
        res.json(furniture);
    } else {
        res.status(404).send('Furniture not found');
    }


})



app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
