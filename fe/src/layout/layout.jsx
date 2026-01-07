import {Outlet} from "react-router-dom"
import Navbar from '../component/navbar'
import { useState } from "react"

const Layout = () => {
const [cari, setCari] = useState("")

  return (
    <div>
<Navbar cari={cari} setCari={setCari} />
<div className="mt-20 mx-10">
  
<Outlet context={cari} />
</div>
    </div>
  )
}

export default Layout