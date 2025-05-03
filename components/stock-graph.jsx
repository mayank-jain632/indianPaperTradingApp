import React, { useEffect, useRef, memo } from 'react';



export function StockGraph({ symbol }) {
  const container = useRef();

  symbol = symbol.split(".")[0];
  

  useEffect(() => {
      if (!container.current) return;
      container.current.innerHTML = '';
      
      const script = document.createElement("script");
      script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
      script.type = "text/javascript";
      script.async = true;
      script.innerHTML = `
        {          
          "autosize": true,
          "symbol": "${symbol}",
          "timezone": "Etc/UTC",
          "theme": "dark",
          "style": "1",
          "locale": "en",
          "withdateranges": true,
          "range": "YTD",
          "hide_side_toolbar": false,
          "allow_symbol_change": false,
          "save_image": false,
          "details": true,
          "support_host": "https://www.tradingview.com"
        }`;                               

      container.current.appendChild(script);
    },
    []
  );

  return (
    <div style={{height: "50vh", width: "100%"}}>
      <div className="tradingview-widget-container" 
            ref={container} 
            style={{ height: "50vh", width: "100%" }}>
        
      </div>
    </div>
    
  );
}

//export default memo(TradingViewWidget);
