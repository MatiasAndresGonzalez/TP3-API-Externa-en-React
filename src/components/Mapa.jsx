function Mapa({lat, lng}) {

    const url = `https://www.google.com/maps?q=${lat},${lng}`;

  return (
    <a
    href={url}
    target="_blank"
    rel="noopener noreferrer"
    className="mt-2 font-semibold hover:cursor-pointer hover:bg-gray-300 hover:underline p-1"
    >Ver en el mapa</a>
  )
}

export default Mapa