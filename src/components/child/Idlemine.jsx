const IdlemineChart = () => {
  return (
    <div className="col-xxl-8 mt-24 mx-auto">
      <div className="card h-[60vh] radius-8 border-0">
        <div className="card-body p-24">
          <div className="d-flex align-items-center flex-wrap gap-2 justify-content-between">
            <style>{`
              #dexscreener-embed{position:relative;width:100%;padding-bottom:125%;}
              @media(min-width:1400px){#dexscreener-embed{padding-bottom:65%;}}
              #dexscreener-embed iframe{position:absolute;width:100%;height:100%;top:0;left:0;border:0;}
            `}</style>
            <div id="dexscreener-embed">
              <iframe
                src="https://dexscreener.com/solana/AEZjoUACNSpmYHHRNbfknjL8oiBDw6GhtrMm7tZgBfca?embed=1&loadChartSettings=0&trades=0&info=0&chartLeftToolbar=0&chartDefaultOnMobile=1&chartTheme=light&theme=light&chartStyle=0&chartType=usd&interval=15"
                title="DexScreener Chart"
                style={{
                  position: "absolute",
                  width: "100%",
                  height: "100%",
                  top: 0,
                  left: 0,
                  border: 0,
                }}
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IdlemineChart;
