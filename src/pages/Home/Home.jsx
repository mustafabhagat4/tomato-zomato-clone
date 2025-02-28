import React, { useState } from 'react'
import './Home.css'
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay'
import Header from '../../components/commonComponents/header/header'

const Home = () => {
  const [category,setCategory]=useState("All");
  return (
    <div>
    <Header />
    <div>
      <FoodDisplay category={category}/>
    </div>
    </div>
  )
}

export default Home
