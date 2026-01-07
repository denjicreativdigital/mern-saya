import { Link } from "react-router-dom";



function Navbar({cari, setCari}) {
  return(
<>
<div className="fixed flex items-center justify-between w-full bg-amber-600 top-0"> 
      <h1 className="">Logo</h1>

      
      <input
        type="text"
        onChange={(e) => setCari(e.target.value)}
        value={cari}
        className="border mt-5"
        placeholder="cari gan"
      />

<div className="flex gap-5 mr-3 ">
    <Link to='/'>Home</Link>
    <Link to='/post'>Post</Link>
    <Link to='/filter'>filter</Link>
</div>

    </div>
</>

    
  )
}

export default Navbar
