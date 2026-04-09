import axios from 'axios';
import Perfil from './components/perfil'
import { useState, useEffect } from 'react'

function App() {

  const [ usuarios, setUsuarios ] = useState([]);
  const [ carga, setCarga ] = useState(false);
  const [ ocurreError, setOcurreError ] = useState(false);

  const obtenerUsuarios = async () => {
    
    setCarga(true);

    try {
      
      const fetchData = await axios.get("https://jsonplaceholder.typicode.com/users");

      console.log(fetchData);

      const data = fetchData.data;

      if(fetchData.status === 200){
        setUsuarios(data);
      }
    } catch (error) {
      console.error("Ocurrio un error: ", error);
      setOcurreError(true);
    }

    setCarga(false);
  }

  useEffect(
    () => {

      obtenerUsuarios();

    }, []
  )

  return (
    <div className='bg-gray-300'>

    <h1 className='p-3 text-4xl text-center text-cyan-600 font-bold bg-gray-200'>Perfil de Usuarios</h1>

    {ocurreError
    &&
    <div className='text-white bg-red-500 p-5 m-7 rounded-xl text-2xl text-center font-semibold'>Ha ocurrido un error!!!</div>}

    {carga
    ?
    <div>Cargando...</div>
    :
    <div className='grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-9 lg:gap-10 m-5 justify-center items-stretch pb-7'>
      {usuarios.map( (u) =>
        <div
        className="h-full"
        key={u.id}
        >
          <Perfil usuario={u}/>
        </div>
      )}
      
    </div>
    
    }

    </div>
  )
}

export default App
