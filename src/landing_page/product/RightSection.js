import React from "react";

function RightSection({
    imageURL,
    productName,
    productDescription,
    tryDemo,
    learnMore,
    googlePlay,
    appStore,
}) {
    return (
        <div className="container mt-5 p-5">
            <div className="row">

                <div className="col p-2" style={{marginTop: "150px"}}>
                    <h1>{productName}</h1>
                    <p>{productDescription}</p>
                    <div className="mb-4">
                        <a href="{learnMore}" >Learn More→</a>
                    </div>
                </div>

                <div className="col">
                    <img src={imageURL} />
                </div>

            </div>
        </div>

    );
}

export default RightSection;