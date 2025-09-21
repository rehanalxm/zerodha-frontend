import React from "react";

function Hero() {
    return ( 
        <div className="" id="support-section">
            <div className="container">
                <div className="row ">
                    <h4 className="col-10 p-5">
                        Support Portal
                    </h4>
                    <a className="col-2 mt-5" id="anchor" style={{marginRight: "0px"}} href="">Track Tickets</a>
                </div>

                <div className="row">
                    <div className="col mx-4 p-4">
                        <h4>Search for an answer or browse help topics <br />to create a ticket</h4>
                        <input placeholder="Eg: how do i active F&O, why is order getting rejected.." />
                        <br />
                        <a>Track account opening</a>
                        <a>Track segment activation</a>
                        <a>Intraday</a>
                        <br />
                        <a>margins</a>
                        <a>Kite user manual</a>
                    </div>
                    <div className="col p-4 " id="right-ticket">
                        <h4>Featured</h4>
                        <ol className="lh-lg mt-3">
                            <li><a>Current Takeovers and Delisting - January 2024</a></li>
                            <li><a>Latest Intraday leverages - MIS & CO</a></li>
                        </ol>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Hero;