import { Link } from "react-router-dom";

const FooterComp = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950">
      {}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {}
        <div className="flex flex-col items-center text-center space-y-4">
          {}
          <Link to="/" className="flex items-center gap-2">
            {}
            <div className="w-10 h-10 bg-barca-accent rounded-full flex items-center justify-center shadow-md">
              <span className="text-barca-primary font-black text-base">B</span>
            </div>
            {}
            <span className="text-white font-bold text-2xl tracking-wide">
              Barca<span className="text-barca-accent">TiX</span>
            </span>
          </Link>

          {}
          <p className="text-gray-400 text-sm max-w-md">
            Ticketing Platform for FC Barcelona Matches
          </p>

          {}
          <div className="w-24 h-0.5 bg-gradient-to-r from-barca-primary to-barca-secondary rounded-full mt-2"></div>
        </div>

        {}
        <div className="mt-8 pt-6 border-t border-gray-800">
          <p className="text-center text-gray-500 text-xs">
            &copy; {currentYear} BarcaTiX. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterComp;
