const Wadah = require('./model/model.js')
const mongoose = require('mongoose')

mongoose.connect('mongodb://127.0.0.1:27017/crud_mern')

const dataMasyarakat = [
    {
        nama: "jagat",
        umur: 20,
        asal: 'majalengka',
        gender: 'laki-laki'
    },
    {
        nama: "Nasutio",
        umur: 21,
        asal: 'kuningan',
        gender: 'laki-laki'
    },
    {
        nama: "zahra",
        umur: 13,
        asal: 'Cirebon',
        gender: 'perempuan'
    },
    {
        nama: "syifa",
        umur: 10,
        asal: 'Cirebon',
        gender: 'perempuan'
    },
    {
        nama: "dila",
        umur: 20,
        asal: 'tuban',
        gender: 'perempuan'
    },
]

Wadah.insertMany(dataMasyarakat).then(() => {
    console.log('berhasil menambahkan')
}).catch((err) =>{
    console.log('gagal')
} )