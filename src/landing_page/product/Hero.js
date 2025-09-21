import React from "react";

function Hero() {
    return (
        <div className="container p-5 text-center mt-5 mb-5 border-bottom">
            <h1 className="fs-2 " >Zerodha Products</h1>
            <h3 className="fs-4 lh-lg text-muted    " style={{ fontWeight: "normal" }}>Sleek, modern, and intuitive trading platforms</h3>
            <p className="mb-5">Check out our <a href="#">investment offerings →</a></p>
        </div>
    );
}

export default Hero;