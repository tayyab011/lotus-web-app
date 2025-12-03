import React from 'react';
import Banner from '../components/Banner';
import { useLoaderData } from 'react-router-dom';
import PopulerGames from '../components/PopulerGames';
import Newsletter from '../components/Newsletter';
import Lodaer from '../components/Lodaer';
import CategoriesSlider from '../components/CategoriesSlider';
import FAQSection from '../components/FAQsection';

const Home = () => {
    const loaderData=useLoaderData();
   
    return (
      <div className="">
        <title>Home</title>
        <Banner />

        <PopulerGames loaderData={loaderData} />
        <CategoriesSlider loaderData={loaderData} />
        <Newsletter />
        <FAQSection/>
      </div>
    );
};

export default Home;