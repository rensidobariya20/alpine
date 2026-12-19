import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './Alpine/Navbar';
import Hero from './Alpine/Hero';
import FeaturedSection from './Alpine/FeaturedSection';
import DiningSection from './Alpine/DiningSection';
import WellnessSection from './Alpine/WellnessSection';
import RoyalBanquetsSection from './Alpine/RoyalBanquetsSection';
import SommelierSection from './Alpine/SommelierSection';
import SpaSanctuarySection from './Alpine/SpaSanctuarySection';
import TransferFleetSection from './Alpine/TransferFleetSection';
import CryoSoundVaultSection from './Alpine/CryoSoundVaultSection';
import HorlogerieVaultSection from './Alpine/HorlogerieVaultSection';
import GrandMasterDirectorySection from './Alpine/GrandMasterDirectorySection';
import GrandGuestMemoirsSection from './Alpine/GrandGuestMemoirsSection';
import Footer from './Alpine/Footer';

import Banquets from './pages/Banquets/Banquets';

export default function App() {

  const [isDarkMode, setIsDarkMode] = useState(true);

  return (
    <BrowserRouter>

      <div
        style={{
          backgroundColor: isDarkMode ? '#121116' : '#FAF9FB',
          minHeight: '100vh'
        }}
      >

        <Navbar
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
        />

        <Routes>

          {/* HOME PAGE */}
          <Route
            path="/"
            element={
              <>
                <Hero isDarkMode={isDarkMode} />

                <FeaturedSection
                  isDarkMode={isDarkMode}
                />

                <DiningSection
                  isDarkMode={isDarkMode}
                />

                <WellnessSection
                  isDarkMode={isDarkMode}
                />

                <RoyalBanquetsSection
                  isDarkMode={isDarkMode}
                />

                <SommelierSection
                  isDarkMode={isDarkMode}
                />

                <SpaSanctuarySection
                  isDarkMode={isDarkMode}
                />

                <TransferFleetSection
                  isDarkMode={isDarkMode}
                />

                <CryoSoundVaultSection
                  isDarkMode={isDarkMode}
                />

                <HorlogerieVaultSection
                  isDarkMode={isDarkMode}
                />

                <GrandMasterDirectorySection
                  isDarkMode={isDarkMode}
                />

                <GrandGuestMemoirsSection
                  isDarkMode={isDarkMode}
                />
              </>
            }
          />

          {/* BANQUETS PAGE */}
          <Route
            path="/banquets"
            element={
              <Banquets
                isDarkMode={isDarkMode}
              />
            }
          />

        </Routes>

        <Footer
          isDarkMode={isDarkMode}
        />

      </div>

    </BrowserRouter>
  );
}