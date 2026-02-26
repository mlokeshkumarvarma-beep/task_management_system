const Header = () => {
  return (
    <header className="bg-indigo-600 text-white">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold">
          Task management system 
        </h1>

        {/* Navigation */}
        <nav>
          <ul className="flex space-x-6 font-medium">
            <li className="hover:text-gray-200 cursor-pointer">Home</li>
            <li className="hover:text-gray-200 cursor-pointer">About</li>
            <li className="hover:text-gray-200 cursor-pointer">Services</li>
            <li className="hover:text-gray-200 cursor-pointer">Contact</li>
          </ul>
        </nav>

        {/* Button */}
        <button className="bg-white text-indigo-600 px-4 py-2 rounded hover:bg-gray-100 transition">
          Login
        </button>
      </div>
    </header>
  );
};

export default Header;