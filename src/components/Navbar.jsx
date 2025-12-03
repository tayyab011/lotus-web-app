import React, { use } from "react";
import logo from "../assets/logo121.jpg";
import userlogo from "../assets/user.jpg";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../provider/AuthProvider";
import { toast } from "react-toastify";

const Navbar = () => {
  const { user, logout } = use(AuthContext);
  const navigate = useNavigate();

  const logOut = () => {
    logout()
      .then(() => {
        toast.success("user logout successful", {
          position: "top-right",
          autoClose: 5000,
        });
      })
      .catch((err) => alert(err.message));
  };

 return (
   <div className="navbar px-4 shadow">
     {/* LEFT: Logo + Hamburger */}
     <div className="flex items-center gap-3 flex-1 lg:flex-none">
       {/* Hamburger (mobile only) */}
       <div className="dropdown lg:hidden">
         <label tabIndex={0} className="btn btn-error">
           <svg
             xmlns="http://www.w3.org/2000/svg"
             className="h-7 w-7"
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
         </label>

         <ul
           tabIndex={0}
           className="menu dropdown-content mt-3 z-[100] p-3 shadow bg-black rounded-box w-52"
         >
           {user ? (
             <>
               <li>
                 <NavLink to="/" className="gradient-button">
                   <span className="gradient-text">Home</span>
                 </NavLink>
               </li>
               <li>
                 <NavLink to="/games" className="gradient-button">
                   <span className="gradient-text">All Games</span>
                 </NavLink>
               </li>
               <li>
                 <NavLink to="/about" className="gradient-button">
                   <span className="gradient-text">About Us</span>
                 </NavLink>
               </li>
               <li>
                 <NavLink to="/contact" className="gradient-button">
                   <span className="gradient-text">Contact</span>
                 </NavLink>
               </li>
               <li>
                 <a onClick={logOut} className="gradient-button">
                   <span className="gradient-text">Logout</span>
                 </a>
               </li>
             </>
           ) : (
             <>
               <li>
                 <NavLink to="/" className="gradient-button">
                   <span className="gradient-text">Home</span>
                 </NavLink>
               </li>
               <li>
                 <NavLink to="/games" className="gradient-button">
                   <span className="gradient-text">All Games</span>
                 </NavLink>
               </li>
               <li>
                 <NavLink to="/about" className="gradient-button">
                   <span className="gradient-text">About Us</span>
                 </NavLink>
               </li>
               <li>
                 <NavLink to="/contact" className="gradient-button">
                   <span className="gradient-text">Contact</span>
                 </NavLink>
               </li>
               <li>
                 <NavLink to="/login" className="gradient-button">
                   <span className="gradient-text">Login</span>
                 </NavLink>
               </li>
               <li>
                 <NavLink to="/register" className="gradient-button">
                   <span className="gradient-text">Register</span>
                 </NavLink>
               </li>
             </>
           )}
         </ul>
       </div>

       {/* Logo */}
       <img
         onClick={() => navigate("/")}
         className="w-12 h-12 rounded-full cursor-pointer"
         src={logo}
         alt="logo"
       />
     </div>

     {/* RIGHT SIDE: ONLY USER IMAGE (mobile + desktop) */}
     {user && (
       <div className="flex lg:hidden">
         <Link to="/profile">
           <img
             className="w-10 h-10 rounded-full"
             src={user?.photoURL ? user.photoURL : userlogo}
             alt="user"
           />
         </Link>
       </div>
     )}

     {/* DESKTOP MENU */}
     <div className="hidden lg:flex flex-1 justify-end">
       <ul className="menu menu-horizontal px-1 gap-4 items-center">
         {user ? (
           <>
             <li>
               <NavLink to="/" className="btn gradient-button">
                 <span className="gradient-text">Home</span>
               </NavLink>
             </li>
             <li>
               <NavLink to="/games" className="btn gradient-button">
                 <span className="gradient-text">All Games</span>
               </NavLink>
             </li>
             <li>
               <NavLink to="/about" className="btn gradient-button">
                 <span className="gradient-text">About Us</span>
               </NavLink>
             </li>
             <li>
               <NavLink to="/contact" className="btn gradient-button">
                 <span className="gradient-text">Contact</span>
               </NavLink>
             </li>
             <li>
               <a onClick={logOut} className="btn gradient-button">
                 <span className="gradient-text">Logout</span>
               </a>
             </li>

             <Link to="/profile">
               <img
                 className="w-12 h-12 rounded-full"
                 src={user?.photoURL ? user.photoURL : userlogo}
                 alt="user"
               />
             </Link>
           </>
         ) : (
           <>
             <li>
               <NavLink to="/" className="btn gradient-button">
                 <span className="gradient-text">Home</span>
               </NavLink>
             </li>
             <li>
               <NavLink to="/games" className="btn gradient-button">
                 <span className="gradient-text">All Games</span>
               </NavLink>
             </li>
             <li>
               <NavLink to="/about" className="btn gradient-button">
                 <span className="gradient-text">About Us</span>
               </NavLink>
             </li>
             <li>
               <NavLink to="/contact" className="btn gradient-button">
                 <span className="gradient-text">Contact</span>
               </NavLink>
             </li>
             <li>
               <NavLink to="/login" className="btn gradient-button">
                 <span className="gradient-text">Login</span>
               </NavLink>
             </li>
             <li>
               <NavLink to="/register" className="btn gradient-button">
                 <span className="gradient-text">Register</span>
               </NavLink>
             </li>
           </>
         )}
       </ul>
     </div>
   </div>
 );
};

export default Navbar;
