import React from 'react';
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import OverviewCounter from './components/OverviewCounter/OverviewCounter';
import OurMissions from './components/OurVision/OurVision';
import Banner from './components/Banner/Banner'
import Banner2 from './components/Banner/Banner2'
import VideoBanner from './components/Banner/VideoBanner'
export default function App() {
  return (
     <>
     <main className='overflow-x-hidden dark:bg-gray-900 bg-white'>
      <Navbar/>
      <Hero/>
      <OverviewCounter/>
      <OurMissions/>
      <Banner/>
      <Banner2/>
      <VideoBanner/>
     </main>
    </>
  )
}
