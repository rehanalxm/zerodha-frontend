import React from "react";

function LeftSection({ 
    imageURL,
    productName,
    productDescription,
    tryDemo,
    learnMore,
    googlePlay,
    appStore,}
) {
    return ( 
        <div className="container mt-5 p-5">
            <div className="row">
                <div className="col-6">
                    <img src={imageURL} />
                </div>
                <div className="col-6 p-5 mt-5">
                    <h1>{productName}</h1>
                    <p>{productDescription}</p>
                    <div className="mb-4">
                        <a href="{tryDemo}" >Try Demo→</a>
                        <a href="{learnMore}" className="mx-5 p-5" style={{ margin:"50px"}}>Learn More→</a>
                    </div>
                    <div className="">
                        <a href="{googlePlay}">
                            <img src="media/images/googlePlayBadge.svg" />
                        </a>

                        <a href="{appStore}" className="mx-4">
                            <img src="media/images/appStoreBadge.svg" />
                        </a>
                    </div>
                </div>

            </div>
        </div>
     );
}

export default LeftSection;