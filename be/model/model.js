const mongoose = require('mongoose')

const tabel = new mongoose.Schema({
    nama:{
        type: String,
        required:true
    },
    umur:{
        type:Number,
        required: true
    },
    asal:{
        type: String, 
        required:true
    },
    gender:{
        type: String,
        required: true,
        enum: ['laki-laki', 'perempuan' , 'trans']
    }
})

const Wadah = mongoose.model('crud', tabel)

module.exports = Wadah