const express = require('express')
const app = express()
const PORT = process.env.PORT || 3000

app.get('/', (req, res) => {
    res.send('Welcome to the home page')
})


app.get('/contact-us', (req, res) => {
    res.send('Contact us')
})

app.get('/about', (req, res) => {
    res.send('about us')
})

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})