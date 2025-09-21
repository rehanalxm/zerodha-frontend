import React from 'react';

function Awards() {
    return (
        <div className='container mt-5 p-5'>
            <div className='row p-5'>
                <div className='col-6'>
                    <img src='media/images/largestBroker.svg' />
                </div>
                <div className='col-6'>
                    <h1>Largest stock broker in India</h1>
                    <p className='mb-5'>2+ million Zerodha clients contribute to over 15% of all retail order volumes in India daily by trading and investing in:</p>
                    <div className='row'>
                        <div className='col-6'>
                            <ul>
                                <li><p>Futures and Options</p></li>
                            </ul>
                            <ul>
                                <li><p>commodity derivatives</p></li>
                            </ul>
                            <ul>
                                <li><p>Currency derivatives</p></li>
                            </ul>
                        </div>
                        <div className='col-6'>
                            <ul>
                                <li><p>Stock & IPOs</p></li>
                            </ul>
                            <ul>
                                <li><p>Direct mutual funds</p></li>
                            </ul>
                            <ul>
                                <li><p>Bonds and Govt. Securities</p></li>
                            </ul>

                        </div>
                        

                    </div>
                    <img src='media/images/pressLogos.png' alt='Press Logo' style={{width:"90%" }} />
                </div>

            </div>
        </div>
    );
}

export default Awards;