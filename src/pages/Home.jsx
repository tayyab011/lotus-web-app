import React from 'react';
import Banner from '../components/Banner';
import { useLoaderData } from 'react-router-dom';
import PopulerGames from '../components/PopulerGames';
import Newsletter from '../components/Newsletter';
import Lodaer from '../components/Lodaer';

const Home = () => {
    const loaderData=useLoaderData();
   
    return (
      <div className="w-11/12 mx-auto py-5">
        <title>Home</title>
        <Banner />

        <PopulerGames loaderData={loaderData} />

        <Newsletter/>
       
      </div>
    );
};

export default Home;