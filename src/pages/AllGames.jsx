import React from 'react';
import { useLoaderData } from 'react-router-dom';
import PopulerGameCard from '../components/PopulerGameCard';

const AllGames = () => {

    const loaderGame=useLoaderData()

    return (
      <div className='w-11/12 mx-auto'>
        <title>All Games</title>
        <div className="grid grid-cols-1 md:grid-cols-3 sm:grid-cols-2 gap-5">
          {loaderGame.map((games) => (
            <PopulerGameCard key={games.id} games={games} />
          ))}
        </div>
      </div>
    );
};

export default AllGames;