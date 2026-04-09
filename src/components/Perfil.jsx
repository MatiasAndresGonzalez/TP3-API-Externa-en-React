import imagen from '../assets/imagen de perfil.png'
import BotonDatos from './BotonDatos';

function Perfil({usuario}) {

  return (
    <div className="p-3 bg-gray-200 h-full flex flex-col items-beetwen text-center rounded-2xl shadow-xl shadow-gray-500 text-[9px] sm:text-[11px] lg:text-[13px] text-gray-800 border-2 border-gray-400">
      <img
      className='rounded-2xl mb-6 border-2 border-gray-300 shadow-md shadow-gray-400'
      src={imagen}
      alt="foto de perfil"/>
      <h2 className="font-bold mb-4">{usuario.username}, {usuario.name}</h2>
      <p className='mb-3'>Empresa: {usuario.company.name}</p>
      <BotonDatos usuario={usuario}/>
    </div>
  )
}

export default Perfil