import { Link, NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm px-4 mx-auto ">
      {/* LEFT */}
      <div className="navbar-start">
        {/* Mobile menu */}
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </div>

          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="/Apps">Apps</NavLink>
            </li>
            <li>
              <NavLink to="/Installation">Installation</NavLink>
            </li>
          </ul>
        </div>

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-xl font-bold">
          <img
            src="/logo.png"
            alt="HERO.IO Logo"
            className="w-6 h-6"
          />
          <span className="bg-linear-to-r from-[#7B4CF2] to-[#9B5CF6] bg-clip-text text-transparent  ">HERO.IO</span>
        </Link>
      </div>

      {/* CENTER (Desktop menu) */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-2">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "text-purple-600" : "text-gray-700 hover:text-purple-500 font-semibold"
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/apps" className={({ isActive }) =>
                isActive ? "text-purple-600" : "text-gray-700 hover:text-purple-500 font-semibold"
              }
            >
              Apps
            </NavLink>
          </li>
          <li>
            <NavLink to="/installation" className={({ isActive }) =>
                isActive ? "text-purple-600" : "text-gray-700 hover:text-purple-500 font-semibold"
              }
            >
              Installation
            </NavLink>
          </li>
        </ul>
      </div>

      {/* RIGHT */}
      <div className="navbar-end">
        <a
          href="https://github.com/YOUR_GITHUB_USERNAME"
          target="_blank"
          rel="noreferrer"
          className="bg-linear-to-r from-[#7B4CF2] to-[#9B5CF6] hover:from-[#6C3FE8] hover:to-[#8F4EEB] text-white font-medium px-4 py-2 rounded-md transition"
        >
          Contribute
        </a>
      </div>
    </div>
  );
};

export default Navbar;
