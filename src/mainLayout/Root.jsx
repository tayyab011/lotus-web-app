import React from 'react';
import Navbar from '../components/Navbar';
import { Outlet, useNavigate, useNavigation } from 'react-router-dom';
import Footer from '../components/Footer';
import Lodaer from '../components/Lodaer';
import { motion } from "framer-motion";

const Root = () => {
  const { state } = useNavigation();
  
    return (
      <div className='w-11/12 mx-auto'>
        <div className="sticky top-0 h-fit z-50   shadow-xs ">
          <Navbar />
        </div>
        <div className="-z-10">
          {state == "loading" ? (
            <Lodaer />
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.4,
                scale: { type: "spring", visualDuration: 0.4, bounce: 0.3 },
              }}
              className="w-full"
            >
              
              <Outlet />
            </motion.div>
          )}
        </div>

        <Footer />
      </div>
    );
};

export default Root;