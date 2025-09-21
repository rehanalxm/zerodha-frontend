import React from "react";

function Brokerage() {
    return ( 
        <div className="container p-5 mt-5 border-top">
            <div className="row">
                <div className="col-7">
                    <h1 className="fs-3 text-center"><a href="#">Brokerage calculator</a></h1>
                    <ul className="fs-6 mt-4 lh-lg text-muted">
                        <li >Call & Trade and RMS auto-squareoff: Additional charges of ₹50 + GST per order.</li>
                        <li>Digital contract notes will be sent via e-mail.</li>
                        <li>Physical copies of contract notes, if required, shell be changed ₹20 per contract note. Courier charges apply.</li>
                        <li>For NRI account (non-PIS), 0.5% or ₹100 per executed order for equity (whichever is lower).</li>
                        <li>For NRI account (PIS), 0.55 or ₹200 per executed order for equity (whichever is lower).</li>
                        <li>If the account is in debit balance, any order placed will be changed ₹40 per executed order instead of ₹20 per executed order.</li>
                    </ul>
                </div>
                <div className="col-1"></div>
                <div className="col-4 text-center">
                    <h1 className="fs-3"><a href="#">List of charges</a></h1>
                </div>
            </div>
        </div>
     );
}

export default Brokerage;