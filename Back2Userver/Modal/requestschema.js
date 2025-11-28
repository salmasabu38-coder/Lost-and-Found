const mongoose = require('mongoose')

const requestSchema = new mongoose.Schema({
    userid: {
        type: mongoose.Schema.Types.ObjectId,
        ref:"users",
    },
    itemid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "items",
    },
    personalid:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "users"
    },
    status:{
        type: String,
        enum:["pending","accepted","rejected"],
        default:"pending"
    }
})

module.exports = mongoose.model('requests', requestSchema)