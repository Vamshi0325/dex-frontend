import { useState } from "react";
import { Link } from "react-router-dom";

const NetworksInfo = () => {
  const [activeFilter, setActiveFilter] = useState("all"); // Default to "all"

  // Define token data in a structured format
  const tokenData = {
    ownedTokens: [
      {
        name: "Idlemine",
        value: "$40,000",
        change: 80,
        trend: "up",
        icon: "ri-shopping-cart-fill",
        type: "owned",
      },
    ],
    liquidityTokens: [
      {
        name: "TLoop",
        value: "$40,000",
        change: 80,
        trend: "up",
        icon: "ri-shopping-cart-fill",
        type: "liquidity",
      },
      {
        name: "Spade",
        value: "$35,000",
        change: 95,
        trend: "up",
        icon: "ri-handbag-fill",
        type: "liquidity",
      },
    ],
  };

  // Combine all tokens
  const allTokens = [...tokenData.ownedTokens, ...tokenData.liquidityTokens];

  // Filter tokens based on active filter
  const filteredTokens =
    activeFilter === "all"
      ? allTokens
      : activeFilter === "owned"
      ? tokenData.ownedTokens
      : tokenData.liquidityTokens;

  // Define color classes in order for rotation
  const colorClasses = [
    {
      gradient: "gradient-deep-1",
      line: "line-bg-primary",
      bg: "bg-primary-100",
      text: "text-primary-600",
    },
    {
      gradient: "gradient-deep-2",
      line: "line-bg-lilac",
      bg: "bg-lilac-200",
      text: "text-lilac-600",
    },
    {
      gradient: "gradient-deep-3",
      line: "line-bg-success",
      bg: "bg-success-200",
      text: "text-success-600",
    },
    {
      gradient: "gradient-deep-4",
      line: "line-bg-warning",
      bg: "bg-warning-focus",
      text: "text-warning-600",
    },
    {
      gradient: "gradient-deep-2",
      line: "line-bg-lilac",
      bg: "bg-lilac-200",
      text: "text-lilac-600",
    },
  ];

  // Component to render a token card
  const TokenCard = ({ token, index }) => {
    const colorIndex = index % colorClasses.length;
    const colorSet = colorClasses[colorIndex];

    return (
      <div className="col-xxl-3 col-xl-4 col-sm-6">
        <Link to={`/networks/${token.name}`} className="card-link">
          <div
            className={`px-20 py-16 shadow-1 radius-8 h-100 ${colorSet.gradient} left-line ${colorSet.line} position-relative overflow-hidden token-card`}
          >
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-1 mb-8">
              <div>
                <span className="mb-2 fw-medium text-secondary-light text-md">
                  {token.name}
                </span>
                <h6 className="fw-semibold mb-1">{token.value}</h6>
              </div>
              <span
                className={`w-44-px h-44-px radius-8 d-inline-flex justify-content-center align-items-center text-2xl mb-12 ${colorSet.bg} ${colorSet.text} token-icon`}
              >
                <i className={token.icon} />
              </span>
            </div>
            <p className="text-sm mb-0">
              <span
                className={`${
                  token.trend === "up"
                    ? "bg-success-focus text-success-main"
                    : "bg-danger-focus text-danger-main"
                } px-1 rounded-2 fw-medium text-sm`}
              >
                <i
                  className={`ri-arrow-right-${
                    token.trend === "up" ? "up" : "down"
                  }-line`}
                />{" "}
                {token.change}%
              </span>{" "}
              From last month{" "}
            </p>
          </div>
        </Link>
      </div>
    );
  };

  // CSS for hover effects
  const hoverStyles = `
    .token-card {
      transition: all 0.3s ease;
      transform: translateY(0);
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
    }
    
    .token-card:hover {
      transform: translateY(-5px) scale(1.02);
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
      z-index: 10;
    }
    
    .token-icon {
      transition: all 0.3s ease;
    }
    
    .token-card:hover .token-icon {
      transform: scale(1.1);
    }
    
    .card-link {
      text-decoration: none;
      display: block;
    }
    
    .card-link:hover {
      text-decoration: none;
    }
  `;

  // Handle filter change
  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
  };

  return (
    <>
      <style>{hoverStyles}</style>

      <div className="mb-0 mt-24 d-flex flex-wrap justify-content-between gap-16 ">
        <h6 className="mb-0 pb-9">Tokens</h6>
        <ul
          className="nav button-tab nav-pills mb-0 gap-12"
          id="pills-tab-three"
          role="tablist"
        >
          <li className="nav-item" role="presentation">
            <button
              className={`nav-link fw-semibold text-secondary-light rounded-pill px-20 py-6 border border-neutral-300 ${
                activeFilter === "all" ? "active" : ""
              }`}
              onClick={() => handleFilterChange("all")}
              type="button"
            >
              All
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              className={`nav-link fw-semibold text-secondary-light rounded-pill px-20 py-6 border border-neutral-300 ${
                activeFilter === "owned" ? "active" : ""
              }`}
              onClick={() => handleFilterChange("owned")}
              type="button"
            >
              Owned
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              className={`nav-link fw-semibold text-secondary-light rounded-pill px-20 py-6 border border-neutral-300 ${
                activeFilter === "liquidity" ? "active" : ""
              }`}
              onClick={() => handleFilterChange("liquidity")}
              type="button"
            >
              Liquidity
            </button>
          </li>
        </ul>
      </div>

      <div className="col-12 mt-16">
        <div className="card radius-12">
          <div className="card-body p-16">
            <div className="row gy-4">
              <div className="col-12">
                <h6 className="mb-0 fw-semibold text-primary">
                  {activeFilter === "all" && "All Tokens"}
                  {activeFilter === "owned" && "Owned Tokens"}
                  {activeFilter === "liquidity" && "Liquidity Tokens"}
                </h6>
              </div>
              {filteredTokens.map((token, index) => (
                <TokenCard
                  key={`${token.type}-${index}`}
                  token={token}
                  index={index}
                />
              ))}

              {filteredTokens.length === 0 && (
                <div className="col-12 text-center py-20">
                  <p className="text-secondary-light">No tokens found</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default NetworksInfo;
