import { useState } from 'react'
import Header from './components/Header'
import SideBar from './components/SideBar'
import { Route, Routes } from 'react-router'
import Permanent from './routes/Permanent'
import Featured from './routes/Featured'
import Weapon from './routes/Weapon'

function App() {
  const [pullHistory, setPullHistory] = useState([]);
  const [currency, setCurrency] = useState([100]);

  const FIVE_STAR_SHARE = 0.01;
  const FOUR_STAR_SHARE = 0.5;
  const THREE_STAR_SHARE = 0.75;

  const handleRateDistribution = (data) => {
    const fiveStarRate = FIVE_STAR_SHARE / data.filter((item) => item.rarity === 5).length;
    const fourStarRate = (1 * FOUR_STAR_SHARE) / data.filter((item) => item.rarity === 4).length;
    const threeStarRate = (1 * THREE_STAR_SHARE) / data.filter((item) => item.rarity === 3).length;

    const newData = data.map((item) => {
      if (item.rarity === 4) {
        return { ...item, rate: fourStarRate }
      } else if (item.rarity === 3) {
        return { ...item, rate: threeStarRate }
      }
      return { ...item, rate: fiveStarRate };
    });

    return newData;
  }

  const handlePull = (data) => {
    if (currency <= 0) return;
    let rndNum = Math.random();

    for (const item of data) {
      rndNum = rndNum - item.rate;

      if (rndNum <= 0) {
        setPullHistory(prevHistory => [ ...prevHistory, item]);
        setCurrency(prevCurrency => prevCurrency - 1);
        return;
      }
    }
  }

  const handleMultiPull = (data) => {
    if (currency < 10) return;

    for (let i = 0; i < 10; i++) {
      handlePull(data);
    }
  }
  console.log(pullHistory)

  return (
    <main className="app-content">
      <Header currency={currency}/>
      <Routes>
        <Route path="/" 
          element={
            <Permanent 
              handleRateDistribution={handleRateDistribution}
              handlePull={handlePull}
              handleMultiPull={handleMultiPull} 
            />
          } 
        />
        <Route path="/featured-banner" 
          element={
            <Featured
              handleRateDistribution={handleRateDistribution}
              handlePull={handlePull}
              handleMultiPull={handleMultiPull} 
            />
          } 
        />
        <Route path="/weapon-banner" 
          element={
            <Weapon
              handleRateDistribution={handleRateDistribution}
              handlePull={handlePull}
              handleMultiPull={handleMultiPull} 
            />
          } 
        />
      </Routes>
      <SideBar />
    </main>
  );
};

export default App;
