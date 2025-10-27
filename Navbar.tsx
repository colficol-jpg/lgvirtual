export default function Navbar() {
  return (
    <nav className="bg-white shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-primary">TiendaTV</h1>
        <ul className="flex gap-6 text-sm font-medium text-gray-700">
          <li className="hover:text-primary cursor-pointer">Inicio</li>
          <li className="hover:text-primary cursor-pointer">Promociones</li>
          <li className="hover:text-primary cursor-pointer">Beneficios</li>
          <li className="hover:text-primary cursor-pointer">Contacto</li>
        </ul>
      </div>
    </nav>
  )
}