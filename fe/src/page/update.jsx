import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const Update = () => {
    const navigate = useNavigate()
  const { id } = useParams();

  const [nama, setNama] = useState("");
  const [umur, setUmur] = useState("");
  const [asal, setAsal] = useState("");
  const [gender, setGender] = useState("");

  useEffect(() => {
    fetch(`http://localhost:4000/identitas/${id}`)
      .then((respon) => respon.json())
      .then((res) => {
        setNama(res.nama);
        setUmur(res.umur);
        setAsal(res.asal);
        setGender(res.gender);
      });
  }, [id]);

  const updatein = (e) => {
    e.preventDefault();

    const formdata = new FormData(); 
    formdata.append("nama", nama);
    formdata.append("umur", umur);
    formdata.append("asal", asal);
    formdata.append("gender", gender);
    try {
      fetch(`http://localhost:4000/update/${id}`, {
        method: "PATCH",
        body: formdata,
      });
      navigate('/')
    } catch (error) {
      console.log("error di", error);
    }
    };

  return (
    <div>
      <form className="flex gap-5" onSubmit={updatein}>
        <input type="text" className="border" value={nama} onChange={(e) => setNama(e.target.value)} />
        <input type="number" className="border" value={umur} onChange={(e) => setUmur(e.target.value)}/>
        <input type="text" className="border" value={asal} onChange={(e) => setAsal(e.target.value)}/>

        <select name="" id="" value={gender} onChange={(e) => setGender(e.target.value)}>
          <option value="laki-laki">laki-laki</option>
          <option value="perempuan">perempuan</option>
          <option value="trans">trans</option>
        </select>
        <button type="submit" className="bg-amber-700 py-2 px-3">
          Updatein
        </button>
      </form>
    </div>
  );
};

export default Update;
