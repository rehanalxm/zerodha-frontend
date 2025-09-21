import React from "react";

function Team() {
    return (
        <div className="container mb-5 p-5">
            <div className="row">
                <div>
                    <h1 className="text-center">People</h1>

                </div>
                <div className="row mt-5 mb-5">
                    <div className="col-6 text-center mt-4 p-4 ">
                        <img src="media\images\nithinKamath.jpg" style={{ borderRadius: "50%", height: "400px", width: "400px", objectFit: "cover" }}></img>

                        <h2 className="mt-4 mb-4">Nithin Kamath</h2>
                        <p className="mb-4">Founder & CEO</p>
                    </div>

                    <div className="col-6 text-justify mt-5 lh-lg pl-5 pr-5 ">
                        <p className="mt-5 mb-4">
                            Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.
                        </p>
                        <p className="mt-4 mb-4">
                            He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).
                        </p>
                        <p className="mt-4 mb-4">
                            Playing basketball is his zen.

                            Connect on <a href="/">Homepage</a> / <a href="#">TradingQnA</a> / <a href="/tweeter">Twitter</a>
                        </p>
                    </div>
                </div>
            </div>
            <div className="row mt-5 mb-5">
                <div className="col text-center">
                    <img src="media/images/nikhil.jpg" style={{ borderRadius: "50%", height: "300px", width: "300px", objectFit: "cover" }} alt="Nikhil Kamath" />

                    <h2 className="mt-4 mb-4" style={{fontWeight:"lighter"}}>Nikhil Kamath</h2>
                    <p className="mb-4">Co-founder & CFO</p>

                    <a className="text-decoration-none" data-bs-toggle="collapse" href="#bioNikhil"
                        role="button" aria-expanded="false" aria-controls="bioNikhil">
                        Bio<span>&#9662;</span>
                    </a>
                    <div className="collapse mt-3 m-5" id="bioNikhil">
                        <p className="small text-muted mb-0">
                            Nikhil is an astute and experienced investor, and he heads financial planning at Zerodha. An avid reader, he always appreciates a good game of chess.
                        </p>
                    </div>
                </div>
                <div className="col text-center">
                    <img src="media/images/kailash.jpg" style={{ borderRadius: "50%", height: "300px", width: "300px", objectFit: "cover" }} alt="Dr.Kailash Nadh" />

                    <h2 className="mt-4 mb-4" style={{fontWeight:"lighter"}}>Dr.Kailash Nadh</h2>
                    <p className="mb-4">CTO</p>

                    <a className="text-decoration-none" data-bs-toggle="collapse" href="#bioKailash"
                        role="button" aria-expanded="false" aria-controls="bioKailash">
                        Bio<span>&#9662;</span>
                    </a>
                    <div className="collapse mt-3 m-5" id="bioKailash">
                        <p className="small text-muted mb-0">
                            Kailash has a PhD in Artificial Intelligence & Computational Linguistics, and is the brain behind all our technology and products. He has been a developer from his adolescence and continues to write code every day.
                        </p>
                    </div>
                </div>
                <div className="col text-center">
                    <img src="media/images/venu.jpg" style={{ borderRadius: "50%", height: "300px", width: "300px", objectFit: "cover" }} alt="Venu Madhav" />
                    <h2 className="mt-4 mb-4" style={{fontWeight:"lighter"}}>Venu Madhav</h2>
                    <p className="mb-2">COO</p>

                    <a className="text-decoration-none" data-bs-toggle="collapse" href="#bioVenu"
                        role="button" aria-expanded="false" aria-controls="bioVenu">
                        Bio<span>&#9662;</span>
                    </a>
                    <div className="collapse mt-3 m-5" id="bioVenu">
                        <p className="small text-muted mb-0">
                            Venu is the backbone of Zerodha taking care of operations and ensuring that we are compliant to rules and regulations. He has over a dozen certifications in financial markets and is also proficient in technical analysis. Workouts, cycling, and adventuring is what he does outside of Zerodha.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Team;