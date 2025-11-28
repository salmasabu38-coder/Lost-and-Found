const mongoose= require('mongoose')

const itemSchema = new mongoose.Schema({
    itemname:{
        type:String,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    brand:{
        type:String,
        required:true
    },
    colour:{
        type:String,
        required:true
    },
    date:{
        type:String,
        required:true
    },
    time:{
        type:String,
        required:true
    },
    landmark:{
        type:String
    },
    locality:{
        type:String,
        required:true
    },
    district:{
        type:String,
        required:true
    },
    state:{
        type:String,
        required:true
    },
    country:{
        type:String,
        required:true
    },
    name:{
        type:String,
        required:true
    },
    contact:{
        type:Number,
        required:true
    },
    email:{
        type:String
    },
    place:{
        type:String,
        required:true
    },
    itemmode:{
        type:String,
        required:true
    },
    image:{
        type: Object
    },
    personalid: {
        type: mongoose.Schema.Types.ObjectId,
        ref:"users"
    }
})

module.exports = new mongoose.model('items',itemSchema)