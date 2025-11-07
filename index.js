const express = require('express')
const path = require('path')
const morgan = require('morgan'); // For debug and logging info on terminal
require('dotenv').config()

const app = express()
const port = process.env.PORT


app.use(express.urlencoded({ extended: true })); // To parse incoming form data ( extended uses advanced parsing (nested objects))
app.use(morgan('dev'));


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/test', (req, res) => {
    res.send("This is a test route for node express backend.")
})

const options = {
    root: path.join(__dirname, 'public')
}
app.get('/testhtml', (req, res) => {
    res.sendFile('test.html', options)
})

app.get('/testform', (req, res) => {
    res.sendFile('testform.html', options)
})

app.post('/submit', (req, res) => {
    const username = req.body.username
    const dateofbirth = new Date(req.body.dateofbirth);
    const currentdate = new Date();
    let years = currentdate.getFullYear() - dateofbirth.getFullYear()
    let months = currentdate.getMonth() - dateofbirth.getMonth()
    let days = currentdate.getDate() - dateofbirth.getDate()
    if (months < 0 || (months === 0 && days < 0)) {
        years--;
    }
    res.send(`<h1 style="text-align: center;">Your name is ${username} and you are ${years} years old</h1>`)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
