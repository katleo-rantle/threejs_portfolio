import { Menu, X as Close } from "lucide-react"
import { useState } from "react"
import { navLinks } from "../constants"
const NavItems = () => {
  return (
    <ul className="nav-ul">
      {navLinks.map(({ id, name, href }) => (
        <li key={id} className='nav-li'>
          <a href={href} className='nav-li_a' onClick={() => {}}>
            {name}
          </a>
        </li>
      ))}
    </ul>
  );
}
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(true)
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/90">
      <div className="section-center">
        <div className="flex justify-between items-center py-5 mx-auto c-space">
          <a href="/" className="text-neutral-400 font-bold text-xl hover:text-white transition-colors">Katleo</a>
          <button onClick={() => setIsOpen(!isOpen)} className="text-neutral-400 hover:text-white focus:outline-none sm:hidden flex" aria-label="toggle menu">
            {isOpen ? <Close className="w-6 h-6 text-white"/> : <Menu className="w-6 h-6 text-white"/>}
          </button>
          <nav className="sm:flex hidden">
            <NavItems />
          </nav>
        </div>
      </div>
      {/* mobile menu */}
      <div className={`nav-sidebar ${isOpen?'max-h-screen': 'max-h-0'}`}>
        <nav className="p-5">
          <NavItems />
        </nav>
      </div>
    </header>
  )
}
export default Navbar