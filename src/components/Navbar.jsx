import React, { use } from 'react';


import logo from "../assets/logo121.jpg"
import userlogo from "../assets/user.jpg"
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../provider/AuthProvider';
import { toast } from 'react-toastify';
const Navbar = () => {
    const {  user, logout } = use(AuthContext);
const navigate=useNavigate()

    const logOut=()=>{
        logout().then(()=>{
          toast.success("user logout successfull", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
          });
           
        }).catch((err)=>{
             alert(err.message);
        })
    }
    return (
      <div>
        <div className="navbar   ">
          <div className="flex-1">
            <img
              onClick={() => navigate("/")}
              className="w-12 h-12 rounded-full cursor-pointer"
              src={logo}
              alt=""
            />
          </div>
          <div className="flex">
            <ul className="menu menu-horizontal px-1 gap-4 items-center">
              {user ? (
                <>
                  <li>
                    <NavLink to="/" className="btn  gradient-button ">
                      <span className="gradient-text ">Home</span>
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/games" className="btn  gradient-button ">
                      <span className="gradient-text">All Games</span>
                    </NavLink>
                  </li>
                  <li>
                    <a
                      onClick={logOut}
                      className="btn   gradient-button text-[gradient-text]"
                    >
                      <span className="gradient-text">Logout</span>
                    </a>
                  </li>
                  <Link to="/profile">
                    {" "}
                    <img
                      className="w-12 h-12 rounded-full "
                      src={user?.photoURL ? user.photoURL : userlogo}
                    />
                  </Link>
                </>
              ) : (
                <>
                  <li>
                    <NavLink to="/login" className="btn  gradient-button ">
                      <span className="gradient-text">Login</span>
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/register"
                      className="btn  gradient-button text-[gradient-text]"
                    >
                      <span className="gradient-text">Register</span>
                    </NavLink>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </div>
    );
};

export default Navbar;