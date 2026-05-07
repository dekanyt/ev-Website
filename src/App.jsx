
import { useEffect, useState } from 'react'
import './App.css'
import Background from './Components/Background/Background';
import Navbar from './Components/Navbar/Navbar';
import Hero from './Components/Hero/Hero';

function App() {

  let heroData = [
    {text1:"Dive into ",text2:"what you love"},
    {text1:"Indulge",text2:"your passions"},
    {text1:"Give in to ",text2:"your passions"},
  ]

   const [heroCount,setheroCount]=useState(2);
   const [playstatus , setplaystatus]=useState(false); 

   useEffect(()=>{
    setInterval(() => {
      setheroCount((count)=>{return count===2 ? 0 : count+1})
    }, 3000);
   },[])

  return (
    <>
    <Background playstatus={playstatus} heroCount={heroCount}/>
    <Navbar/>
    <Hero  setplaystatus={setplaystatus}
           heroData={heroData[heroCount]}
           heroCount={heroCount}
           setheroCount={setheroCount}
           playstatus={playstatus} 
    />
    </>
  )
}

export default App
