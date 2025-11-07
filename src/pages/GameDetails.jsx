import React from 'react';
import { Link, useLoaderData, useNavigate, useParams } from 'react-router-dom';
import NotFound from './NotFound';

const GameDetails = () => {
    const {id}=useParams();
    const loaderData=useLoaderData()
    const navigate=useNavigate()
   

    const findGame = loaderData.find(game=>game.id == id)
   const {
     title,
     coverPhoto,
     category,
     downloadLink,
     description,
     ratings,
     developer,
   } = findGame || {};

if (!findGame) {
  return <NotFound/>
}else{
 return (
   <div>
     <title>{title}</title>
     <div className="w-11/12 mx-auto my-10">
       <div className="card lg:card-side b shadow-xl">
         <figure className="lg:w-1/2">
           <img
             src={coverPhoto}
             alt={title}
             className="w-full h-full object-cover rounded-xl"
           />
         </figure>
         <div className="card-body lg:w-1/2 space-y-3">
           <h2 className="card-title text-3xl font-black gradient-text">
             {title}
           </h2>
           <p className="gradient-text font-bold">{description}</p>

           <div className="mt-4">
             <p>
               <span className="font-black">Category:</span>{" "}
               <span className="gradient-text font-bold">{category}</span>
             </p>
             <p>
               <span className="font-black">Developer:</span>{" "}
               <span className="gradient-text font-bold">{developer}</span>
             </p>
             <p>
               <span className="font-black">Ratings:</span>{" "}
               <span className="gradient-text font-bold">⭐ {ratings}</span>
             </p>
           </div>

           <div className="card-actions justify-start mt-6">
             <a
               href={downloadLink}
               target="_blank"
               rel="noopener noreferrer"
               className="btn gradient-button gradient-text"
             >
               <span className="gradient-text"> Download Game</span>
             </a>
             {/* <button
                
                  className="btn mt-4 gradient-button gradient-text"
                >
                  <span className="gradient-text"> Register</span>
                </button> */}
             {/*  <a className="btn btn-outline btn-secondary"></a> */}

             <button
               onClick={() => navigate(`/`)}
               className="bg-pink-950 text-pink-400 border cursor-pointer border-pink-400 border-b-4 font-medium overflow-hidden relative px-4 py-2 rounded-md hover:brightness-150 hover:border-t-4 hover:border-b active:opacity-75 outline-none duration-300 group"
             >
               <span className="bg-pink-400 shadow-pink-400 absolute -top-[150%] left-0 inline-flex w-80 h-[5px] rounded-md opacity-50 group-hover:top-[150%] duration-500 shadow-[0_0_10px_10px_rgba(0,0,0,0.3)]"></span>
               Back to Home
             </button>
           </div>
         </div>
       </div>
     </div>
   </div>
 );
}


   
};

export default GameDetails;