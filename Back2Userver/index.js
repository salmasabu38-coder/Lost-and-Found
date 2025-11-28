const express = require('express')
const app = express()
const database = require('./db')
const bodyparser = require('body-parser')
const cors = require('cors')

app.use(cors())

const router = require('./router')

app.use(bodyparser.json())
app.use('/', router)
app.use(express.static(`${ __dirname }/imageupload`));


app.listen(5020, () => {
    console.log("Server running on port 5020")
})