import { useState } from "react";
import useReactApexChart from "../../hook/useReactApexChart";
import NetworksInfo from "./NetworksInfo";

const NETWORKS = [
  {
    name: "Solana",
    symbol: "SOL",
    price: "$45,138",
    change: "+ 27%",
    changeClass: "text-success-main",
    img: "assets/images/currency/crypto-img3.png",
    bgClass: "bg-gradient-end-5",
    chartColor: "#C817F8",
    chartId: "solanaAreaChart",
  },
  {
    name: "Bitcoin",
    symbol: "BTC",
    price: "$45,138",
    change: "+ 27%",
    changeClass: "text-success-main",
    img: "assets/images/currency/crypto-img1.png",
    bgClass: "bg-gradient-end-3",
    chartColor: "#F98C08",
    chartId: "bitcoinAreaChart",
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    price: "$45,138",
    change: "- 27%",
    changeClass: "text-danger-main",
    img: "assets/images/currency/crypto-img2.png",
    bgClass: "bg-gradient-end-1",
    chartColor: "#5F80FF",
    chartId: "ethereumAreaChart",
  },
  {
    name: "Litecoin",
    symbol: "LTE",
    price: "$45,138",
    change: "+ 27%",
    changeClass: "text-success-main",
    img: "assets/images/currency/crypto-img4.png",
    bgClass: "bg-gradient-end-6",
    chartColor: "#2171EA",
    chartId: "litecoinAreaChart",
  },
  {
    name: "Dogecoin",
    symbol: "DOGE",
    price: "$45,138",
    change: "+ 27%",
    changeClass: "text-success-main",
    img: "assets/images/currency/crypto-img5.png",
    bgClass: "bg-gradient-end-3",
    chartColor: "#C2A633",
    chartId: "dogecoinAreaChart",
  },
];

const NetworksAll = () => {
  const [selectedNetwork, setSelectedNetwork] = useState("ALL");
  const [showNetworkInfo, setShowNetworkInfo] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  let { createChartThree } = useReactApexChart();

  const handleSelectNetwork = (network) => {
    if (selectedNetwork === network) return;

    setIsAnimating(true);

    if (network === "ALL") {
      setShowNetworkInfo(false);
      setTimeout(() => {
        setSelectedNetwork("ALL");
        setIsAnimating(false);
      }, 300);
    } else {
      setSelectedNetwork(network);
      setTimeout(() => {
        setShowNetworkInfo(true);
        setIsAnimating(false);
      }, 100);
    }
  };

  const handleCardClick = (network) => {
    handleSelectNetwork(network); // Same logic as the dropdown selection
  };

  const isNetworkSelected = (symbol) => {
    return selectedNetwork === symbol;
  };

  // CSS for hover and zoom effect, box-shadow, and animations
  const hoverStyles = `
    .crypto-card {
      transition: all 0.3s ease;
      position: relative;
      cursor: pointer;
      border-radius: 8px; /* Ensure rounded corners on hover */
    }

    .crypto-card::before {
      content: '';
      position: absolute;
      top: -2px;
      left: -2px;
      right: -2px;
      bottom: -2px;
      z-index: -1;
      border-radius: 14px;
      background: linear-gradient(45deg, #ffd700, #ffed4e, #ffffff, #ffed4e, #ffd700);
      background-size: 400% 400%;
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    /* Hover state for zoom and shadow */
    .crypto-card:hover {
      transform: scale(1.05); /* Zoom effect */
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2); /* Box shadow */
      z-index: 10; /* Ensures the hovered card appears above others */
    }

    .crypto-card:hover::before {
      opacity: 1;
      animation: gradient-shine 2s ease infinite;
    }

    /* Keyframes for the gradient shine animation */
    @keyframes gradient-shine {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    /* Animation for network info */
    .network-info-enter {
      opacity: 0;
      transform: translateY(20px);
    }
    .network-info-enter-active {
      opacity: 1;
      transform: translateY(0);
      transition: opacity 0.5s ease, transform 0.5s ease;
    }
    .network-info-exit {
      opacity: 1;
      transform: translateY(0);
    }
    .network-info-exit-active {
      opacity: 0;
      transform: translateY(20px);
      transition: opacity 0.3s ease, transform 0.3s ease;
    }
    
    /* Pulse animation for selected network */
    @keyframes pulse {
      0% { transform: scale(1); }
      50% { transform: scale(1.03); }
      100% { transform: scale(1); }
    }
    .network-selected {
      animation: pulse 0.5s ease;
    }
  `;

  return (
    <>
      <style>{hoverStyles}</style> {/* Add hover styles here */}
      <div className="dropdown">
        <button
          className="btn btn-primary-600 not-active px-18 py-11 dropdown-toggle toggle-icon "
          type="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          {selectedNetwork === "ALL" ? "Select Network" : selectedNetwork}
        </button>
        <ul className="dropdown-menu">
          <li>
            <button
              className="dropdown-item px-16 py-8 rounded text-secondary-light bg-hover-neutral-200 text-hover-neutral-900"
              type="button"
              onClick={() => handleSelectNetwork("ALL")}
            >
              ALL
            </button>
          </li>
          {NETWORKS.map((network) => (
            <li key={network.symbol}>
              <button
                className="dropdown-item px-16 py-8 rounded text-secondary-light bg-hover-neutral-200 text-hover-neutral-900"
                type="button"
                onClick={() => handleSelectNetwork(network.symbol)}
              >
                {network.symbol}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="row row-cols-xxxl-5 row-cols-lg-3 row-cols-sm-2 row-cols-1 gy-4 mt-4">
        {(selectedNetwork === "ALL"
          ? NETWORKS
          : NETWORKS.filter((network) => network.symbol === selectedNetwork)
        ).map((network) => (
          <div className="col" key={network.symbol}>
            <div
              className={`card shadow-none border crypto-card ${
                network.bgClass
              } ${isNetworkSelected(network.symbol) ? "network-selected" : ""}`}
              onClick={() => handleCardClick(network.symbol)} // Add click handler here
            >
              <div className="card-body p-20">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                  <img
                    src={network.img}
                    alt={network.name}
                    className="w-40-px h-40-px rounded-circle flex-shrink-0"
                  />
                  <div className="flex-grow-1">
                    <h6 className="text-xl mb-1">{network.name}</h6>
                    <p className="fw-medium text-secondary-light mb-0">
                      {network.symbol}
                    </p>
                  </div>
                </div>
                <div className="mt-3 d-flex flex-wrap justify-content-between align-items-center gap-1">
                  <div className="">{network.price}</div>
                  <span className={`${network.changeClass} text-md`}>
                    {network.change}
                  </span>
                  <div
                    id={network.chartId}
                    className="remove-tooltip-title rounded-tooltip-value"
                  >
                    {createChartThree(network.chartColor)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Network Info with Animation */}
      {selectedNetwork !== "ALL" && (
        <div
          className={`row gy-4 mt-4 ${
            showNetworkInfo
              ? "network-info-enter-active"
              : "network-info-exit-active"
          }`}
          style={{
            opacity: showNetworkInfo ? 1 : 0,
            transform: `translateY(${showNetworkInfo ? 0 : "20px"})`,
            transition: "opacity 0.5s ease, transform 0.5s ease",
          }}
        >
          <NetworksInfo />
        </div>
      )}
    </>
  );
};

export default NetworksAll;
