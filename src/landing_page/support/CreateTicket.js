import React from "react";

function CreateTicket() {
    return (
        <div className="container p-5">
            <div className="row">
                <h1 className="fs-3 mx-4 text-dark">
                    To create a ticket, select a relevent topic
                </h1> 
                <div className="col mt-5 mb-5 p-5">
                    <h4 className="mb-4 fs-5"><i className="fa-solid fa-circle-plus"></i>Account Opening</h4>

                    <p><a href="#">Online Account Opening</a></p>
                    <p><a href="#">Offline Account Opening</a></p>
                    <p><a href="#">Company, Partnership and HUF Account Opening</a></p>
                    <p><a href="#">NRI Account Opening</a></p>
                    <p><a href="#">Charges at Zerodha</a></p>
                    <p><a href="#">Zerodha IDFC FIRST Bank 3-in-1 Account</a></p>
                    <p><a href="#">Getting Started</a></p>
                </div>

                <div className="col mt-5 mb-5 p-5">
                    <h4 className="mb-4 fs-5"><i class="fa-solid fa-user"></i>Your Zerodha Account</h4>

                    <p><a href="#">Login Credentials</a></p>
                    <p><a href="#">Account Modification and Segment Addition</a></p>
                    <p><a href="#">DP ID and bank details</a></p>
                    <p><a href="#">Your Profile</a></p>
                    <p><a href="#">Transfer and conversion of shares</a></p>
                </div>

                <div className="col mt-5 mb-5 p-5">
                    <h4 className="mb-4 fs-5"><i class="fa-solid fa-chart-column"></i>Your Zerodha Account</h4>

                    <p><a href="#">Margin/leverage, Product and Order</a></p>
                    <p><a href="#">Kite Web and Mobile</a></p>
                    <p><a href="#">Trading FAQs</a></p>
                    <p><a href="#">Corporate Actions</a></p>
                    <p><a href="#">Sentinel</a></p>
                    <p><a href="#">Kite API</a></p>
                    <p><a href="#">Pi and other platfroms</a></p>
                    <p><a href="#">Stockreports+</a></p>
                    <p><a href="#">GTT</a></p>
                </div>
            </div>

            <div className="row">
                
                <div className="col mt-3 mb-5 p-5">
                    <h4 className="mb-4 fs-5"><i class="fa-solid fa-credit-card"></i>Funds</h4>

                    <p><a href="#">Adding Funds</a></p>
                    <p><a href="#">Fund Withdrawal</a></p>
                    <p><a href="#">eMandates</a></p>
                    <p><a href="#">Adding Bank Accounts</a></p>
                    
                </div>

                <div className="col mt-3 mb-5 p-5">
                    <h4 className="mb-4 fs-5"><i class="fa-solid fa-circle-notch"></i>Console</h4>

                    <p><a href="#">Reports</a></p>
                    <p><a href="#">Ledger</a></p>
                    <p><a href="#">Portfolio</a></p>
                    <p><a href="#">60 Day Challenge</a></p>
                    <p><a href="#">IPO</a></p>
                    <p><a href="#">Referral Program</a></p>
                </div>

                <div className="col mt-3 mb-5 p-5">
                    <h4 className="mb-4 fs-5"><i class="fa-regular fa-circle-dot"></i>Coin</h4>

                    <p><a href="#">Understanding Mutual Funds</a></p>
                    <p><a href="#">About coin</a></p>
                    <p><a href="#">Buying and Selling through Coin</a></p>
                    <p><a href="#">Starting an SIP</a></p>
                    <p><a href="#">Managing your Portfolio</a></p>
                    <p><a href="#">Coin App</a></p>
                    <p><a href="#">Moving to Coin</a></p>
                    <p><a href="#">Government Securities</a></p>
                    
                </div>
            </div>
        </div>
    );
}

export default CreateTicket;