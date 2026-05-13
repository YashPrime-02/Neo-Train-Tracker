import { useState } from "react";

import Navbar from "../components/Navbar";
import SearchPanel from "../components/SearchPanel";
import RouteVisualizer from "../components/RouteVisualizer";
import BackgroundEffects from "../components/BackgroundEffects";

import { trainRoutes } from "../data/trainRoutes";

import "../styles/Home.css";

function Home() {

  /* SELECTED TRAIN */

  const [selectedTrain, setSelectedTrain] =
    useState(trainRoutes[0]);

  /* SEARCH */

  const handleTrainSearch = (trainNumber) => {

    const foundTrain =
      trainRoutes.find(
        (train) =>
          train.trainNumber === trainNumber
      );

    if (foundTrain) {

      setSelectedTrain(foundTrain);

    } else {

      alert("Train Not Found");
    }
  };

  return (

    <div className="home-page">

      <BackgroundEffects />

      <Navbar />

      {/* SEARCH */}

      <div className="hero-section">

        <SearchPanel
          onSearch={handleTrainSearch}
        />

      </div>

      {/* VISUALIZER */}

      <div className="visualizer-section">

        <RouteVisualizer
          currentTrain={selectedTrain}
        />

      </div>

    </div>
  );
}

export default Home;