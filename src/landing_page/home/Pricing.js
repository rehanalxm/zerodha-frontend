import React from 'react';

function Pricing() {
    return (
        <div className='container p-5'>
            <div className='row p-5'>
                
                <div className='col-6'>
                    <h1 className='mb-4 fs-2'>Unbeatable Pricing</h1>
                    <p>We pioneered the concept of discount broking and price <br />transparency in India. Flat fees and no hidden charges.</p>
                    <a href='#' style={{ textDecoration: "none" }} >See pricing<i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
                </div>
                
                <div className='col-6 '>
                    <div className='row text-center '>
                        <div className='col border p-3'>
                            <h1 className='mb-4'>₹0</h1>
                            <p>Free equity delivery and direct <br /> mutual funds</p>
                        </div>
                        <div className='col border p-3'>
                            <h1 className='mb-4'>₹20</h1>
                            <p>Intraday & FAQ</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Pricing;