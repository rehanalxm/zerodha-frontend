import React from "react";

function Hero() {
    return (
        <div className="container p-5">
            <div className="row">
                <div className="col-12 text-center mt-5 mb-5">
                    <h1 className="mt-5 mb-5 fs-4">
                        We pioneered the discount broking model in India.<br />
                        Now, we are breaking ground with our technology.
                    </h1>
                </div>

                <div className="row border-top mt-5">
                    <div className="mt-5 mb-5 col-6 px-5 lh-lg text-justify pl-5 pr-5">
                        <p className="mb-4">
                            We kick-started operations on the 15th of August, 2010 with the goal of breaking all barriers that traders and investors face in India in terms of cost, support, and technology. We named the company Zerodha, a combination of Zero and "Rodha", the Sanskrit word for barrier.
                        </p>
                        <p className="mb-4">
                            Today, our disruptive pricing models and in-house technology have made us the biggest stock broker in India.
                        </p>
                        <p className="mb-4">
                            Over 1.6+ crore clients place billions of orders every year through our powerful ecosystem of investment platforms, contributing over 15% of all Indian retail trading volumes.
                        </p>
                    </div>
                    <div className="mt-5 mb-5 col-6 px-5 lh-lg text-justify pl-5 pr-5">
                        <p className="mb-4">
                            In addition, we run a number of popular open online educational and community initiatives to empower retail traders and investors.
                        </p>
                        <p className="mb-4">
                            <a href="#">Rainmatter,</a> our fintech fund and incubator, has invested in several fintech startups with the goal of growing the Indian capital markets.
                        </p>
                        <p className="mb-4">
                            And yet, we are always up to something new every day. Catch up on the latest updates on our <a href="/">blog</a> or see what the media is <a href="/about">saying about us</a> or learn more about our business and product <a href="/">philosophies.</a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Hero;