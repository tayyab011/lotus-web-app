import React from 'react';
import PopulerGameCard from './PopulerGameCard';

const PopulerGames = ({ loaderData }) => {
const sortedData = [...loaderData].sort((a, b) => b.ratings - a.ratings).slice(0,4)



  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 sm:grid-cols-2 gap-5 py-5 mt-5 flex-1">
      {sortedData.map((games) => (
        <PopulerGameCard key={games.id} games={games} />
      ))}
    </div>
  );
};

export default PopulerGames;