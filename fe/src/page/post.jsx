import { useState } from "react";
import { useNavigate } from "react-router-dom";



const Post = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    nama: "",
    umur: "",
    asal: "",
    gender: "laki-laki",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("nama", form.nama);
    data.append("umur", form.umur);
    data.append("asal", form.asal);
    data.append("gender", form.gender);

    const respon = await fetch("http://localhost:4000/post", {
      method: "POST",
      body: data,
    });
    if (respon.ok) {
      setForm({
        nama: "",
        umur: "",
        asal: "",
        gender: "laki-laki",
      });
      navigate('/')
    }
  };

 
  return (
    <div className="">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="nama"
          value={form.nama}
          onChange={handleChange}
          className="border mt-10 ml-5"
          placeholder="nama"
        />
        <input
          type="number"
          name="umur"
          className="border mt-10 ml-5"
          value={form.umur}
          onChange={handleChange}
          placeholder="umur"
        />
        <input
          type="text"
          name="asal"
          className="border mt-10  ml-5"
          placeholder="asal"
          value={form.asal}
          onChange={handleChange}
        />
        <select name="gender" id="" value={form.gender} onChange={handleChange}>
          <option value="laki-laki">laki-laki</option>
          <option value="perempuan">perempuan</option>
          <option value="trans">trans</option>
        </select>
        <button type="submit" className="bg-amber-600">
          kirim
        </button>
      </form>
    </div>
  );
};

export default Post;
