import React from "react";

function Universe() {
    return (
        <div className="container p-2 p-5">
            <div className="text-center ">
                <h1 className="fs-3">The Zerodha Universe</h1>
                <p>Extend your trading and investment experience even further with our partner platforms</p>
            </div>
            <div className="row mt-5 p-5">
                <div className="col-4 p-5">
                    <img src="media/images/zerodhaFundhouse.png" style={{ height: "50px", width: "200px" }} />
                    <p>Our asset management venture
                        that is creating simple and transparent index
                        funds to help you save for your goals.
                    </p>
                </div><br />
                <br />
                <div className="col-4 p-5">

                    <img src="media/images/streakLogo.png" style={{ height: "50px", width: "200px" }} />
                    <p>Systematic trading platform
                        that allows you to create and backtest
                        strategies without coding.</p>
                </div>
                <div className="col-4 p-5">
                    <img src="media/images/sensibullLogo.svg" style={{ height: "50px", width: "200px" }} />
                    <p>Options trading platform that lets you
                        create strategies, analyze positions, and examine
                        data points like open interest, FII/DII, and more.
                    </p>
                </div>
                <br />
                <br />
                <div className="col-4 p-5">
                    <img src="media/images/smallcaseLogo.png" style={{ height: "50px", width: "200px" }} />
                    <p>Thematic investing platform
                        that helps you invest in diversified
                        baskets of stocks on ETFs.</p>
                </div>
                <div className="col-4 p-5">
                    <img src="media/images/goldenpiLogo.png" style={{ height: "50px", width: "200px" }} />
                    <p>Investment research platform
                        that offers detailed insights on stocks,
                        sectors, supply chains, and more.</p>
                </div>

                <br />
                <br />
                <div className="col-4 p-5">
                    <img src="media/images/dittoLogo.png" style={{ height: "50px", width: "200px" }} />
                    <p>Personalized advice on life
                        and health insurance. No spam
                        and no mis-selling.
                        Sign up for free</p>
                </div>
            </div>
            <div className="text-center">
                <button className="btn btn-primary ">Sign up for free</button>
            </div>
        </div>
    );
}

export default Universe;