import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import {
  FaTrain,
  FaSignal,
  FaClock,
  FaGaugeHigh,
  FaUsers,
} from "react-icons/fa6";

import "../styles/route-visualizer.css";

function RouteVisualizer({ currentTrain }) {

  /* THEME */

  const trainTheme =
    currentTrain.color;

  /* STATES */

  const [currentIndex, setCurrentIndex] =
    useState(0);

  const [isStopped, setIsStopped] =
    useState(false);

  const [speed, setSpeed] =
    useState(0);

  const [delay, setDelay] =
    useState("ON TIME");

  const [occupancy, setOccupancy] =
    useState("72%");

  const [signal, setSignal] =
    useState("CLEAR");

  const [platform, setPlatform] =
    useState(4);

  const [eta, setEta] =
    useState("02:14");

  const [distance, setDistance] =
    useState(248);

  const [operationStatus, setOperationStatus] =
    useState("RUNNING");

  /* LAYOUT */

  const stationGap = 125;

  const routeHeight =
    currentTrain.route.length * stationGap;

  /* CURRENT STATION */

  const currentStation =
    currentTrain.route[currentIndex];

  const nextStation =
    currentTrain.route[currentIndex + 1];

  /* RESET WHEN TRAIN CHANGES */

  useEffect(() => {

    setCurrentIndex(0);

    setDistance(248);

    setIsStopped(false);

    setSpeed(0);

    setSignal("CLEAR");

    setDelay("ON TIME");

    setOperationStatus("RUNNING");

  }, [currentTrain]);

  /* TELEMETRY */

  const generateTelemetry = (halted) => {

    if (halted) {

      setSpeed(0);

      setSignal("HALTED");

      const haltOptions = [
        "BOARDING",
        "SIGNAL HOLD",
        "2 MIN HALT",
        "WAITING CLEARANCE",
      ];

      const haltStatus =
        haltOptions[
          Math.floor(
            Math.random() * haltOptions.length
          )
        ];

      setDelay(haltStatus);

      setOperationStatus(haltStatus);

    } else {

      const randomSpeed =
        Math.floor(
          Math.random() * (
            currentTrain.maxSpeed - 90
          )
        ) + 90;

      setSpeed(randomSpeed);

      const signalOptions = [
        "CLEAR",
        "GREEN",
        "PRIORITY CLEAR",
      ];

      setSignal(
        signalOptions[
          Math.floor(
            Math.random() * signalOptions.length
          )
        ]
      );

      const runningStatus = [
        "RUNNING",
        "HIGH PRIORITY",
        "EXPRESS MODE",
        "CRUISING",
      ];

      const activeStatus =
        runningStatus[
          Math.floor(
            Math.random() * runningStatus.length
          )
        ];

      setOperationStatus(activeStatus);

      setDelay("ON TIME");
    }

    /* OCCUPANCY */

    const occupancyRandom =
      Math.floor(Math.random() * 30) + 60;

    setOccupancy(`${occupancyRandom}%`);

    /* PLATFORM */

    setPlatform(
      Math.floor(Math.random() * 8) + 1
    );

    /* ETA */

    const mins =
      String(
        Math.floor(Math.random() * 5) + 1
      ).padStart(2, "0");

    const secs =
      String(
        Math.floor(Math.random() * 60)
      ).padStart(2, "0");

    setEta(`${mins}:${secs}`);

    /* DISTANCE */

    setDistance((prev) => {

      const updated =
        prev -
        (
          Math.floor(Math.random() * 12) + 5
        );

      if (updated <= 0) {
        return 248;
      }

      return updated;
    });
  };

  /* TRAIN MOVEMENT */

  useEffect(() => {

    generateTelemetry(isStopped);

    let timeout;

    if (!isStopped) {

      timeout = setTimeout(() => {

        setIsStopped(true);

      }, 2400);

    } else {

      const haltDuration =
        Math.floor(Math.random() * 2000) + 1200;

      timeout = setTimeout(() => {

        setCurrentIndex((prev) => {

          if (
            prev >=
            currentTrain.route.length - 1
          ) {
            return 0;
          }

          return prev + 1;
        });

        setIsStopped(false);

      }, haltDuration);
    }

    return () => clearTimeout(timeout);

  }, [
    currentIndex,
    isStopped,
    currentTrain.route.length
  ]);

  return (

    <motion.div
      className="route-visualizer"
      style={{
        "--train-theme": trainTheme
      }}
      initial={{
        opacity: 0,
        y: 60
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      transition={{
        duration: 1
      }}
    >

      {/* HEADER */}

      <div className="visualizer-header">
        LIVE TRAIN JOURNEY
      </div>

      <div className="visualizer-layout">

        {/* ROUTE */}

        <div
          className="vertical-route"
          style={{
            height: `${routeHeight}px`
          }}
        >

          {/* TRACK */}

          <div className="metro-line"></div>

          {/* ACTIVE TRACK */}

          <motion.div
            className="metro-progress"
            style={{
              background: `
                linear-gradient(
                  to bottom,
                  ${trainTheme},
                  #00ff88
                )
              `
            }}
            animate={{
              height:
                `${currentIndex * stationGap}px`
            }}
            transition={{
              duration: 2.2,
              ease: [0.2, 0.8, 0.2, 1]
            }}
          />

          {/* STATIONS */}

          {
            currentTrain.route.map(
              (station, index) => {

                const topPosition =
                  index * stationGap;

                const isActive =
                  currentIndex === index;

                const isCompleted =
                  currentIndex > index;

                return (

                  <div
                    key={index}
                    className={`
                      station
                      ${station.type}
                      ${isActive ? "active" : ""}
                      ${isCompleted ? "completed" : ""}
                      ${
                        isStopped && isActive
                          ? "halted"
                          : ""
                      }
                    `}
                    style={{
                      top: `${topPosition}px`,
                      left: "50%"
                    }}
                  >

                    <div className="station-light"></div>

                    {/* TOOLTIP */}

                    <div className="station-tooltip">
                      {station.station}
                    </div>

                    {/* NODE */}

                    <div className="station-node">
                      {station.code}
                    </div>

                  </div>
                );
              }
            )
          }

          {/* TRAIN */}

          <motion.div
            className={`
              train-marker
              ${
                isStopped
                  ? "train-halted"
                  : ""
              }
            `}
            animate={{
              top:
                `${currentIndex * stationGap}px`
            }}
            transition={{
              duration: 2.4,
              ease: [0.2, 0.8, 0.2, 1]
            }}
          >
            🚄
          </motion.div>

        </div>

        {/* TELEMETRY */}

        <div className="telemetry-panel">

          {/* TRAIN INFO */}

          <div className="train-info-banner">

            <div
              className="train-color-indicator"
              style={{
                background: trainTheme
              }}
            ></div>

            <div>

              <h3>
                {currentTrain.trainName}
              </h3>

              <p>
                {currentTrain.trainNumber}
                {" • "}
                {currentTrain.category}
              </p>

            </div>

          </div>

          {/* ARRIVAL */}

          <motion.div
            className="arrival-panel"
            key={currentStation.station}
            initial={{
              opacity: 0,
              scale: 0.9,
              y: 20
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0
            }}
            transition={{
              duration: 0.5
            }}
          >

            <div className="arrival-label">
              NOW ARRIVING
            </div>

            <div className="arrival-station">
              {currentStation.station}
            </div>

            <div className="arrival-platform">
              PLATFORM {platform}
            </div>

          </motion.div>

          {/* STATUS */}

          <div
            className={`
              operation-banner
              ${isStopped ? "halt-mode" : ""}
            `}
          >

            <span className="status-dot"></span>

            {operationStatus}

          </div>

          {/* GRID */}

          <div className="telemetry-grid">

            {/* SIGNAL */}

            <div className="telemetry-card">

              <div className="telemetry-icon">
                <FaSignal />
              </div>

              <div>
                <h4>Signal</h4>
                <p>{signal}</p>
              </div>

            </div>

            {/* SPEED */}

            <div className="telemetry-card">

              <div className="telemetry-icon">
                <FaGaugeHigh />
              </div>

              <div>
                <h4>Speed</h4>
                <p>{speed} km/h</p>
              </div>

            </div>

            {/* ETA */}

            <div className="telemetry-card">

              <div className="telemetry-icon">
                <FaClock />
              </div>

              <div>
                <h4>ETA</h4>
                <p>{eta}</p>
              </div>

            </div>

            {/* PLATFORM */}

            <div className="telemetry-card">

              <div className="telemetry-icon">
                <FaTrain />
              </div>

              <div>
                <h4>Platform</h4>
                <p>{platform}</p>
              </div>

            </div>

            {/* OCCUPANCY */}

            <div className="telemetry-card">

              <div className="telemetry-icon">
                <FaUsers />
              </div>

              <div>
                <h4>Occupancy</h4>
                <p>{occupancy}</p>
              </div>

            </div>

            {/* DISTANCE */}

            <div className="telemetry-card">

              <div className="telemetry-icon">
                <FaTrain />
              </div>

              <div>
                <h4>Distance</h4>
                <p>{distance} KM</p>
              </div>

            </div>

          </div>

          {/* NEXT */}

          {
            nextStation && (

              <div className="next-station-box">

                NEXT STOP

                <span>
                  {nextStation.station}
                </span>

              </div>
            )
          }

        </div>

      </div>

    </motion.div>
  );
}

export default RouteVisualizer;