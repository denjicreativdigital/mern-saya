const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const fileUpload = require("express-fileupload");
const Wadah = require("./model/model.js");

// Gunakan variabel environment agar aman
const mongoURI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/crud_mern";

mongoose.connect(mongoURI)
  .then(() => console.log("Koneksi Atlas Berhasil"))
  .catch((err) => console.log("Gagal konek:", err));
  
const app = express();
const port = 4000;

app.use(cors({

  origin: ["https://crud-code.vercel.app"],

  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],

  credentials: true

}));
app.use(express.json());
app.use(fileUpload());

app.get("/identitas", async (req, res) => {
  const dataAll = await Wadah.find();
  res.send(dataAll);
});

app.get("/identitas/:id", async (req, res) => {
  const { id } = req.params;
  const dataAll = await Wadah.findById(id);
  res.send(dataAll);
});

app.post("/post", async (req, res) => {
  try {
    const namain = req.body.nama;
    const umurin = req.body.umur;
    const asalin = req.body.asal;
    const genderin = req.body.gender;

    const masuk = new Wadah({
      nama: namain,
      umur: umurin,
      asal: asalin,
      gender: genderin,
    });

    await masuk.save();
    res.status(201).json({ message: "akhirnyaaaaaa berhasil coooook" });
  } catch (error) {
    res.status(500).json({ message: "Gagal simpan data" });
  }
});

app.patch('/update/:id', async(req,res) => {
  try{
    const {id} = req.params
    const ubah = await Wadah.findByIdAndUpdate(id, req.body)
if(!ubah) {
  res.status(404).json({message: "data tidak ditemukan"})
}

    res.status(201).json({message: "berhasil diubah"})
  } catch {
    res.status(500).json({message: "gagal diubah"})
  }
})


app.delete('/hapus/:id', async(req, res) => {
    try{
    const hapus = await Wadah.findByIdAndDelete(req.params.id)
if(!hapus) {
  res.json({message: "data tak ditemukan"})
}

res.status(201).json({ message: "berhasil dihapus"})    
} catch {
res.status(500).json({message: "gagal menghapus"})
    }

})

app.listen(port, () => {
  console.log(" berhasil terhubung ke server");
});

module.exports = app
