import { useState } from 'react'
import Header from './components/Header'
import SideBar from './components/SideBar'
import { Route, Routes } from 'react-router'
import Permanent from './routes/Permanent'
import Featured from './routes/Featured'
import Weapon from './routes/Weapon'

function App() {
  return (
    <main className="app-content">
      <Header />
      <Routes>
        <Route path="/" element={<Permanent />} />
        <Route path="/featured-veil" element={<Featured />} />
        <Route path="/weapon-veil" element={<Weapon />} />
      </Routes>
      <SideBar />
    </main>
  );
};

export default App;
