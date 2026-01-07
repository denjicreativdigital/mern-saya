import { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";

function Home() {
  const navigate = useNavigate()
  const [data, setData] = useState([]);
  const cari = useOutletContext()

  useEffect(() => {
    fetch("http://localhost:4000/identitas")
      .then((respon) => respon.json())
      .then((json) => setData(json));
  }, []);

  const datain = data.filter((item) => item.nama.includes(cari));

  const handleDelete = (id) => {
    fetch(`http://localhost:4000/hapus/${id}`, {method:"DELETE"})
    .then((respon) => {
      if(respon.ok){
        const updateData = data.filter((item) => item._id !== id)
        setData(updateData)
      }
    })
  }


  return (
    <>
      <div className="flex flex-wrap">
        {datain.map((item) => (
          <div
            className="bg-blue-300 flex flex-col w-[200px] mt-10 mx-2 justify-center"
            key={item._id}
          >
            <h1 className="font-semibold">Nama: {item.nama}</h1>
            <span className="">Umur: {item.umur}</span>
            <span className="">Asal: {item.asal}</span>
            <span className="">Jenis Kelamin:  {item.gender}</span>
          <button className="bg-blue-600" onClick={() => handleDelete(item._id)}>Hapus</button>
          <button className="bg-red-600 text-white" onClick={() => navigate(`/update/${item._id}`)}>Edit</button>
          </div>
        ))}
      </div>
    </>
  );
}

export default Home;
