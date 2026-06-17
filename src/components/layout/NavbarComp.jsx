import { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const NavbarComp = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const location = useLocation();

  const navigate = useNavigate();

  const { user, isAuthenticated, logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();

    navigate("/login");
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="sticky top-0 z-50 bg-barca-primary shadow-md">
      {}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center gap-2" onClick={closeMenu}>
              {}
              <div className="w-9 h-9 bg-barca-accent rounded-full flex items-center justify-center shadow-md">
                <span className="text-barca-primary font-black text-sm">B</span>
              </div>
              {}
              <span className="text-white font-bold text-xl tracking-wide">
                Barca<span className="text-barca-accent">TiX</span>
              </span>
            </Link>
          </div>

          {}
          <div className="hidden md:flex items-center space-x-1">

            {}
            {user?.role === "admin" ? (
              <>
              <Link
                to="/"
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isActive("/")
                    ? "bg-white/20 text-white shadow-inner"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                Home
              </Link>
                <Link
                  to="/admin/dashboard"
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isActive("/admin/dashboard")
                      ? "bg-white/20 text-white shadow-inner"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  Dashboard
                </Link>

                <Link
                  to="/admin/teams"
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isActive("/admin/teams")
                      ? "bg-white/20 text-white shadow-inner"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  Teams
                </Link>
                <Link
                  to="/admin/matches"
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isActive("/admin/matches")
                      ? "bg-white/20 text-white shadow-inner"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  Matches
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/"
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isActive("/")
                      ? "bg-white/20 text-white shadow-inner"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  Home
                </Link>

                <Link
                  to="/matches"
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isActive("/matches")
                      ? "bg-white/20 text-white shadow-inner"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  Matches
                </Link>

                {user?.role === "user" && (
                  <Link
                    to="/my-tickets"
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                      isActive("/my-tickets")
                        ? "bg-white/20 text-white shadow-inner"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    My Tickets
                  </Link>
                )}
              </>
            )}
          </div>

          {}
          <div className="hidden md:flex items-center space-x-3">

            {!isAuthenticated ? (
              <>
                {}
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-white border border-white/30 rounded-lg hover:bg-white/10 transition-all duration-300"
                >
                  Login
                </Link>

                {}
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-medium bg-barca-accent text-barca-primary rounded-lg hover:bg-amber-400 transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                {}
                <span className="text-white text-sm font-semibold">
                  Halo, {user?.name}
                </span>

                {}
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-sm font-medium bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all duration-300"
                >
                  Logout
                </button>
              </>
            )}

          </div>

          {}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-white hover:text-barca-accent transition-colors duration-300 p-2"
              aria-label="Toggle menu"
            >
              {}
              {isMenuOpen ? (
                <HiX className="w-6 h-6" />
              ) : (
                <HiMenuAlt3 className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {}
      {}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          isMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pb-4 space-y-2 bg-barca-primary/90 backdrop-blur-md">
         {}
          {user?.role === "admin" ? (
            <>
              <Link
                to="/admin/dashboard"
                onClick={closeMenu}
                className="block px-4 py-3 rounded-lg text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white transition-all duration-300"
              >
                Dashboard
              </Link>

              <Link
                to="/admin/teams"
                onClick={closeMenu}
                className="block px-4 py-3 rounded-lg text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white transition-all duration-300"
              >
                Teams
              </Link>
              <Link
                to="/admin/matches"
                className="px-4 py-2 rounded-lg text-sm font-medium text-white"
              >
                Matches
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/"
                onClick={closeMenu}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isActive("/")
                    ? "bg-white/20 text-white"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                Home
              </Link>

              <Link
                to="/matches"
                onClick={closeMenu}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isActive("/matches")
                    ? "bg-white/20 text-white"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                Matches
              </Link>

              {user?.role === "user" && (
                <Link
                  to="/my-tickets"
                  onClick={closeMenu}
                  className="block px-4 py-3 rounded-lg text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white transition-all duration-300"
                >
                  My Tickets
                </Link>
              )}
            </>
          )}

          {}
          <div className="border-t border-white/20 my-2"></div>

          {}
          {!isAuthenticated ? (
            <>
              {}
              <Link
                to="/login"
                onClick={closeMenu}
                className="block px-4 py-3 rounded-lg text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white transition-all duration-300"
              >
                Login
              </Link>

              {}
              <Link
                to="/register"
                onClick={closeMenu}
                className="block px-4 py-3 rounded-lg text-sm font-medium text-center bg-barca-accent text-barca-primary hover:bg-amber-400 transition-all duration-300"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              {}
              <div className="px-4 py-2 text-white font-semibold">
                Halo, {user?.name}
              </div>

              {}
              <button
                onClick={() => {
                  closeMenu();
                  handleLogout();
                }}
                className="w-full px-4 py-3 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600 transition-all duration-300"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default NavbarComp;
