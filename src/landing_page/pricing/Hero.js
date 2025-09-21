import React from "react";

function Hero() {
    return (
        <div className="container p-5">
            <div className="text-center mt-5 border-bottom ">
                <h1 className="fs-2">Charges</h1>
                <p className="text-muted fs-4 lh-lg mb-5">List of all charges and taxes</p>
            </div>
            <div className="row mt-5 p-5 text-center">
                <div className="col p-5">
                    <img src="media/images/pricingEquity.svg" />
                    <h1 className="mb-4 fs-4">Free equity delivery</h1>
                    <p>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
                </div>
                <div className="col p-5">
                    <img src="media/images/other-trades.svg" />
                    <h1 className="mb-4 fs-4">Intraday and F&O trades</h1>
                    <p>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
                </div>
                <div className="col p-5">
                    <img src="media/images/pricingMF.svg" />
                    <h1 className="mb-4 fs-4">Free direct MF</h1>
                    <p>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
                </div>
            </div>
        </div>
    );
}

export default Hero;