import React from 'react';
import { motion } from "framer-motion";
import { useNavigate } from 'react-router-dom';

const PopulerGameCard = ({ games }) => {
    const { title, coverPhoto, description, id ,ratings} = games;
    const navigate=useNavigate()
  return (
    <div className="flex">
      <motion.div
        className="card shadow-sm mx-auto cursor-pointer"
        whileHover={window.innerWidth > 768 ? { scale: 1.05 } : {}}
        whileTap={{ scale: 0.99 }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, type: "spring" }}
      >
        <figure>
          <img src={coverPhoto} alt="games" />
        </figure>
        <div className="card-body">
          <div className="flex justify-between">
            <h2 className="card-title gradient-text font-bold">{title}</h2>
            <span className='text-orange-400'>{ratings}</span>
          </div>
          <p className="gradient-text font-semibold">{description}</p>
          <div className="card-actions justify-end">
            {/*  <button
              onClick={() => navigate(`/gamedetail/${id}`)}
              className="btn btn-primary"
            >
              See More
            </button> */}
            <button
              onClick={() => navigate(`/gamedetail/${id}`)}
              class="bg-cyan-950 cursor-pointer text-cyan-400 font-semibold border border-cyan-400 border-b-4 overflow-hidden relative px-4 py-2 rounded-md hover:brightness-150 hover:border-t-4 hover:border-b active:opacity-75 outline-none duration-300 group"
            >
              <span class="bg-cyan-400  shadow-cyan-400 absolute -top-[150%] left-0 inline-flex w-80 h-[5px] rounded-md opacity-50 group-hover:top-[150%] duration-500 shadow-[0_0_10px_10px_rgba(0,0,0,0.3)]"></span>
              See More
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PopulerGameCard;