import React, { use } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../provider/AuthProvider';
import userlogo from "../assets/user.jpg"
import { motion } from 'framer-motion';
const Profile = () => {
    const {user}=use(AuthContext)
     const navigate = useNavigate();
    return (
      <div className="flex justify-center items-center min-h-screen ">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.4,
            scale: { type: "spring", visualDuration: 0.4, bounce: 0.3 },
          }}
          className="card w-96  shadow-xl  bg-gradient-to-r from-[#ea5a87]  to-amber-100"
        >
          <div className="mx-auto mt-12">
            <div className="gradient-border">
              <div className="inner flex items-center justify-center">
                <img
                  src={user?.photoURL || userlogo}
                  alt="Profile"
                  className="rounded-full w-32 h-32 object-cover"
                />
              </div>
            </div>
          </div>

          <div className="card-body items-center text-center">
            <h2 className="card-title text-2xl font-black ">
              {user?.displayName}
            </h2>
            <p className="text-sm opacity-80  font-black">{user?.email}</p>

            <div className="card-actions mt-4">
              <button
                onClick={() => navigate("/myprofile")}
                className="btn mt-4 gradient-button gradient-text"
              >
                <span className="gradient-text"> Update Information</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    );
};

export default Profile;