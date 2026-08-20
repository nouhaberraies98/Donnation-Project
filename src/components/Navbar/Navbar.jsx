import React,{useState,useEffect} from 'react';
import { FaCaretDown } from "react-icons/fa6";
import { BiPhoneCall ,BiSolidSun , BiSolidMoon} from "react-icons/bi";
import {HiMenuAlt1 , HiMenuAlt3} from 'react-icons/hi';
import ResponsiveMenu from './ResponsiveMenu';

const Navbar = () => {
  const [theme , setTheme] = useState(
    localStorage.getItem("theme") ?  localStorage.getItem("theme") : "light"
  );
  const [showMenu, setShowMenu] = useState(false);
  const element = document.documentElement;

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  useEffect(() => {
    if (theme === "dark") {
      element.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      element.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  return (
    <>
      <nav className="bg-gradient-to-l from-violet-900 via-violet-800 to-violet-900
       text-white fixed top-0 left-0 w-full border-b-[1px] border-amber-400 z-50">
        <div className="container">
          <div className="flex items-center justify-between h-[70px] py-2">
            
            {/* section logo */} 
            <div className="text-2xl ml-6 md:text-3xl text-yellow-50 uppercase">
              <a href="#">
                Unity <span className="inline-block font-bold text-yellow-400">Fund</span>
              </a>
            </div>

            {/* section menu bureau */}
            <div className='hidden md:block'>
              <ul className="flex items-center gap-10">
                <li className="group relative cursor-pointer">
                  <a href="#" className="flex items-center gap-[2px] h-[72px]">
                    Home{" "}
                    <span>
                      <FaCaretDown
                        className="group-hover:rotate-180 transition-all duration-200"
                      />
                    </span>
                  </a>
                  {/* dropdown */}
                  <div className='absolute -left-9 
                  hidden w-[150px] bg-white shadow-md p-2 text-black rounded-md 
                  group-hover:block z-50'>
                    <ul className='space-y-3'>
                      <li className='p-2 hover:bg-violet-200'> Services</li>
                      <li className='p-2 hover:bg-violet-200'> About us </li>
                      <li className='p-2 hover:bg-violet-200'> Privacy policy</li>
                    </ul>
                  </div>
                </li>
                <li>About us</li>
                <li>
                  <div className="flex items-center gap-4">
                    {/* icon */}
                    <div>
                      <BiPhoneCall
                        className="text-2xl h-[40px] w-[40px] rounded-md
                         text-white bg-amber-400 hover:bg-amber-500 p-2"
                      />
                    </div>
                    {/* mobile no */}
                    <div>
                      <p>Talk about us</p>
                      <p>+216 92397690</p>
                    </div>
                  </div>
                </li>
                {/* light and dark mode switcher */}
                { theme === "dark" ? (
                  <BiSolidSun  className='text-2xl cursor-pointer'
                  onClick={() => setTheme("light")}/>
                ) : (
                  <BiSolidMoon className='text-2xl cursor-pointer'
                  onClick={() => setTheme("dark")}/>
                )}
              </ul>
            </div>

            {/* section menu mobile */}
            <div className='md:hidden flex items-center gap-4'>
              { theme === "dark" ? (
                <BiSolidSun  className='text-2xl cursor-pointer'
                onClick={() => setTheme("light")}/>
              ) : (
                <BiSolidMoon className='text-2xl cursor-pointer'
                onClick={() => setTheme("dark")}/>
              )}

              {showMenu ? (
                <HiMenuAlt1
                  onClick={toggleMenu}
                  className="cursor-pointer transition-all"
                  size={30}
                />
              ) : (
                <HiMenuAlt3
                  onClick={toggleMenu}
                  className="cursor-pointer transition-all"
                  size={30}
                />
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile sidebar menu Component */}
      <ResponsiveMenu showMenu={showMenu} />
    </>
  )
}

export default Navbar;
