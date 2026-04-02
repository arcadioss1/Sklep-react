import React from 'react'
import logopoprawione from "../imgs/logopoprawione.gif"
import { Facebook,Twitter,Youtube,Instagram } from 'lucide-react'
import { Link } from 'react-router-dom'
function Footer() {
  return (
    <footer className="bg-slate-900 shadow-md">

<div className="bg-slate-800 text-white py-4">
<div className="container mx-auto px-4">
    <div className=" flex justify-center">
        <div className="px-4"><Link to="/regulamin">Regulamin </Link></div>
        <div className="px-4"><Link to="/politykaprywatnosci">Polityka prywatności </Link></div>   
             
    </div>
</div>
</div>
<div className="text-white text-center py-4 mx-auto">
    <a href="https://arcadioss.pl">Zaprojektowane przez arcadioss.pl</a>
</div>
    </footer>
  )
}

export default Footer
