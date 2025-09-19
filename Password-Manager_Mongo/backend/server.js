const express = require('express')
const dotenv = require('dotenv')
const { MongoClient, Collection } = require('mongodb');
const bodyParser = require('body-parser')
const cors = require('cors')
dotenv.config()

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

const dbName = 'Password-manager'
const app = express()
const port = 3000
app.use(bodyParser.json())
app.use(cors())

client.connect();

app.get('/', async (req, res) => {
    const db = client.db(dbName)
    const Collection = db.collection('passwords');
    const finalResult = await Collection.find({}).toArray();
    res.json(finalResult)
})

app.post('/', async (req, res) => {
    const Password = req.body
    const db = client.db(dbName)
    const Collection = db.collection('passwords');
    const finalResult = await Collection.insertOne(Password);
    res.send({success: true, result: finalResult})
})

app.delete('/', async (req, res) => {
    const Password = req.body
    const db = client.db(dbName)
    const Collection = db.collection('passwords');
    const finalResult = await Collection.deleteOne(Password);
    res.send({success: true, result: finalResult})
})

app.listen(port, () => {
    console.log(`Example app listening on http://localhost:${port}`)
})
