import BotonMail from "./BotonMail";
import Mapa from "./Mapa";
import { useState } from "react"


function BotonDatos({usuario}) {

    const [ abierto, setAbierto ] = useState(false);

  return (
    <div>
        <button
        onClick={() => setAbierto(!abierto)}
        className="mt-2 font-bold border border-gray-500 p-2 rounded-xl bg-gray-300 text-blue-800 hover:cursor-pointer hover:bg-gray-200"
        >
          <span className={`inline-block mr-2 transition-transform ${abierto ? "rotate-180" : ""}`}>
          ▼
          </span>
          {abierto ? "Ocultar datos" : "Ver datos personales" }
      </button>
        <div
        className={`
          w-full transition-all duration-300 ease-in-out overflow-hidden
          ${abierto ? "max-h-40 mt-2" : "max-h-0"}
        `}>
          <div className=" max-h-40 pr-1">
            <p className='mb-2'>Telefono: {usuario.phone}</p>
            <p className='mb-2'>Enviar correo: <BotonMail correo={usuario.email}/></p>
            <p className='mb-2'>Sitio Web: {usuario.website}</p>
            <p className='mb-2'>Dirección: {usuario.address.suite} - {usuario.address.street}</p>
            <Mapa lat={usuario.address.geo.lat} lng={usuario.address.geo.lng}/>
          </div>
        </div>
    </div>
  )
}

export default BotonDatos