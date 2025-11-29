import DFC_LOGO from '../../assets/DFC_LOGO.avif';

function Navbar() {
  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-9xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LEFT - Logo + Title */}
        <div className="flex items-center gap-3">
          <img 
            src={DFC_LOGO} 
            alt="logo" 
            className="w-12 h-12 object-contain"
          />
         <a href="home" className="hover:text-black transition text-bold ">Discipline Fitness Coach</a>
        </div>

        {/* CENTER - Nav Links */}
        <div className="flex gap-10 text-gray-700 font-medium text-lg">
          <a href="#" className="hover:text-black transition">Home</a>
          <a href="#" className="hover:text-black transition">Coaching</a>
          <a href="#" className="hover:text-black transition">Blog</a>
          <a href="#" className="hover:text-black transition">Contact</a>
        </div>

        {/* RIGHT - CTA Button */}
        <button className="bg-black text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-gray-800 transition">
          BOOK A CALL
        </button>

      </div>
    </nav>
  );
}

export default Navbar;
