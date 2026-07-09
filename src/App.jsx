import { useState } from 'react'
import Header from './components/Header'
import SideBar from './components/SideBar'
import { Route, Routes } from 'react-router'
import Permanent from './routes/Permanent'
import Featured from './routes/Featured'
import Weapon from './routes/Weapon'
import "./styles/styles.css"
import PullResultsModal from './components/PullResultsModal'

function App() {
  const [pullHistory, setPullHistory] = useState([]);
  const [currency, setCurrency] = useState(500);
  const [pityCounter, setPityCounter] = useState(0);
  const [currentResults, setCurrentResults] = useState([]);
  const [showResults, setShowResults] = useState(false);

  
  const PITY = 80;
  const isAdjusted = pityCounter > PITY;
  const RATE_RATIOS = {
    base: { fiveStarRatio: 0.01, fourStarRatio: 0.3, threeStarRatio: 0.69 },
    pity: { fiveStarRatio: 0.8, fourStarRatio: 0.1, threeStarRatio: 0.61 },
  }

  const handleRateDistribution = (data) => {
    let { fiveStarRatio, fourStarRatio, threeStarRatio } = RATE_RATIOS.base;

    if (!isAdjusted && pityCounter >= PITY) {
      ({ fiveStarRatio, fourStarRatio, threeStarRatio } = RATE_RATIOS.pity);
    } else if (isAdjusted) {
      ({ fiveStarRatio, fourStarRatio, threeStarRatio } = RATE_RATIOS.pity);
    }

    const fiveStarRate = fiveStarRatio / data.filter((item) => item.rarity === 5).length;
    const fourStarRate = (1 * fourStarRatio) / data.filter((item) => item.rarity === 4).length;
    const threeStarRate = (1 * threeStarRatio) / data.filter((item) => item.rarity === 3).length;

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
        if (item.rarity !== 5) {
          setPityCounter(prevPityCounter => prevPityCounter + 1);
        }

        if (item.rarity === 5) {
          setPityCounter(0);
        }
        setPullHistory(prevHistory => [ ...prevHistory, item]);
        setCurrency(prevCurrency => prevCurrency - 1);
        return item;
      }
    }
  }

  const handleSinglePull = (data) => {
    const result = handlePull(data);
    
    if(result) {
      setCurrentResults([result]);
      setShowResults(true);
    }
  }

  const handleMultiPull = (data) => {
    if (currency < 10) return;

    const results = [];
    for (let i = 0; i < 10; i++) {
      const result = handlePull(data);
      if (result) results.push(result);
    }
    setCurrentResults(results);
    setShowResults(true);
  }

  return (
    <div className="banner-container">
      <div className="banner-backdrop"></div>
      <div className="banner-vignette"></div>
      <div className="banner-bottom-fade"></div>
      <div className="banner-tint"></div>
      <main className="app-content">
        {showResults && (
          <PullResultsModal
            results={currentResults}
            onClose={() => setShowResults(false)}
          />
        )}
        <Header currency={currency}/>
        <Routes>
          <Route path="/" 
            element={
              <Permanent 
                handleRateDistribution={handleRateDistribution}
                handlePull={handleSinglePull}
                handleMultiPull={handleMultiPull} 
              />
            } 
          />
          <Route path="/featured-banner" 
            element={
              <Featured
                handleRateDistribution={handleRateDistribution}
                handlePull={handleSinglePull}
                handleMultiPull={handleMultiPull} 
              />
            } 
          />
          <Route path="/weapon-banner" 
            element={
              <Weapon
                handleRateDistribution={handleRateDistribution}
                handlePull={handleSinglePull}
                handleMultiPull={handleMultiPull} 
              />
            } 
          />
        </Routes>
        <SideBar />
      </main>
    </div>
  );
};

export default App;
