import React from "react";
import { useParams, useLoaderData } from "react-router-dom";
import PopulerGameCard from "../components/PopulerGameCard";

const CategoryPage = () => {
  const { name } = useParams();
  const allGames = useLoaderData();
/* console.log(allGames) */
  const filtered = allGames?.filter(
    (game) => game.category.toLowerCase() === name.toLowerCase()
  ); 
/*  console.log("f",filtered)  */
  return (
    <div className="py-10">
      <h2 className="text-3xl font-bold mb-5 gradient-text">
        Category: <span className="gradient-text">{name}</span>
      </h2>

      {filtered?.length === 0 ? (
        <p className="text-red-500">No games found in this category</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filtered.map((game) => (
            <PopulerGameCard key={game.id} games={game} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryPage;
