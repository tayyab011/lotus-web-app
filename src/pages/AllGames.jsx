import React, { useState } from 'react';
import { useLoaderData } from 'react-router-dom';
import PopulerGameCard from '../components/PopulerGameCard';

const AllGames = () => {
  const loaderGame=useLoaderData()
const [game, setGame] = useState( loaderGame );
  const [sortValue, setSortValue] = useState("default");
const sortHandler =(data)=>{
if(data==="lowtohigh"){
  const lh = [...game].sort((a, b) => a.ratings - b.ratings);
  setGame(lh);
}
if (data === "hightolow") {
  const hl = [...game].sort((a, b) => b.ratings - a.ratings);
  setGame(hl);
}
}
    return (
      <div className="py-12">
        <title>All Games</title>

        <select
          value={sortValue}
          onChange={(e) => {
            setSortValue(e.target.value);
            sortHandler(e.target.value);
          }}
          className="select select-error mb-5 bg-red-700"
        >
          <option value="default" disabled>
            Sort ratings :
          </option>

          <option value="lowtohigh">Low to High-Rate</option>

          <option className="" value="hightolow">
            High to Low-Rate
          </option>
        </select>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 sm:grid-cols-2 gap-5">
          {game?.map((games) => (
            <PopulerGameCard key={games.id} games={games} />
          ))}
        </div>
      </div>
    );
};

export default AllGames;