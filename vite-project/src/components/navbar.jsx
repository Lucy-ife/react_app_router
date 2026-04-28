import logo from '../assets/logo.png';

function Navbar() {
  return (
    <nav className="flex items-center justify-between p-4 ">
      <img src={logo} alt="Logo" />
      <ul className="flex items-center text-white gap-4">
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
      <button className="bg-white text-black  py-2 px-4 rounded">
        Get started
      </button>
    </nav>
  );
}

export default Navbar;