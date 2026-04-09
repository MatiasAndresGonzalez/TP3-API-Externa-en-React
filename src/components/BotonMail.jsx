

function BotonMail({correo}) {
  
  const asunto = "subject=Consulta";
  const mensaje = "body=Hola, te escribo por...";

  return (
    <span className="mt-2 font-semibold hover:cursor-pointer hover:bg-gray-300 hover:underline p-1">
        <a
        href={`mailto:${correo}?${asunto}&${mensaje}`}
        target="_blank"
        rel="noopener noreferrer"
        >
          {correo}
        </a>
    </span>
  )
}

export default BotonMail