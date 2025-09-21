import React from 'react';

function NotFound() {
    return ( 
        <div>
            <div className='container col-12 text-center p-5 mt-5 mb-5 ' >
                <h1 className='fs-2'>404 Not Found</h1>
                <p className='' style={{color:"#666666"}}>Sorry, the page looking for does not exist.</p>
                {/* <Link className='btn btn-primary' to="/">Go To Home</Link> */}
            </div>
        </div>
     );
}

export default NotFound;