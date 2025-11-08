import { NavLink } from "react-router-dom";
import { guestLinks } from "../global/navlinks";
import { IoIosClose, IoIosMenu } from "react-icons/io";
import { useState } from "react";

const links = guestLinks;

function LandingNavbar() {
  const [showList, setShowList] = useState(false);
  const Icon = showList ? IoIosClose : IoIosMenu;

  return (
    <header className="sticky top-0 w-full bg-white shadow">
      <div className="relative flex flex-col">
        {/* Navbar Header */}
        <div className="z-10 flex items-center justify-between bg-white p-4">
          <div>LOGO</div>

          <button
            onClick={() => setShowList(!showList)}
            className="cursor-pointer transition-transform duration-300 ease-in-out"
          >
            <Icon
              className="fill-neutral-600 transition-transform duration-300 ease-in-out"
              style={{
                width: "clamp(1.5rem, 4dvh, 3rem)",
                height: "clamp(1.5rem, 4dvh, 3rem)",
                transform: showList ? "rotate(180deg)" : "rotate(0deg)",
              }}
            />
          </button>
        </div>

        {/* Dropdown Menu */}
        <div
          className={`absolute left-0 w-full bg-white p-3 transition-all duration-300 drop-shadow ${
            showList ? "top-full opacity-100" : "-translate-y-full opacity-0"
          }`}
        >
          <ul className="flex w-full flex-col gap-5">
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  [
                    "p-2 text-xl rounded-xl border-l-4 transition-all duration-300 ease-in-out",
                    isActive
                      ? "border-blue-900 font-bold text-blue-500 bg-blue-500/10"
                      : "border-transparent text-neutral-600 hover:text-blue-500",
                  ].join(" ")
                }
              >
                <li>{link.name}</li>
              </NavLink>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}

export default LandingNavbar;
