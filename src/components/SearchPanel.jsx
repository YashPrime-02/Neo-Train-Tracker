import { useState } from "react";

import { motion } from "framer-motion";

import {
  FaTrainSubway
} from "react-icons/fa6";

import "../styles/SearchPanel.css";

function SearchPanel({ onSearch }) {

  const [trainNumber, setTrainNumber] =
    useState("");

  const handleSearch = () => {

    if (!trainNumber.trim()) {
      return;
    }

    onSearch(trainNumber);
  };

  return (

    <motion.div
      className="search-panel"
      initial={{
        opacity: 0,
        y: 80
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      transition={{
        duration: 1
      }}
    >

      <div className="panel-icon">
        <FaTrainSubway />
      </div>

      <h1>
        Track Your Train
      </h1>

      <p>
        Experience futuristic railway tracking
        with immersive animations and
        live route simulation.
      </p>

      <div className="search-box">

        <input
          type="text"
          placeholder="Enter Train Number"
          value={trainNumber}
          onChange={(e) =>
            setTrainNumber(e.target.value)
          }
        />

        <button
          onClick={handleSearch}
        >
          Track Train
        </button>

      </div>

    </motion.div>
  );
}

export default SearchPanel;