import React from 'react'

const Header = () => {
    return (
        <>
            <div className='w-full h-auto'>
                <img className = 'w-full md:block' src ='https://plus.unsplash.com/premium_vector-1682299259831-f79d81c80037?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bGVhcm5pbmd8ZW58MHx8MHx8fDA%3D' alt='' srcSet=''></img>
                <img  className ='w-full md:hidden' src='https://images.unsplash.com/photo-1762330915716-69ffffeeee95?w=1400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8c3R1ZHklMjB3ZWJzaXRlfGVufDB8fDB8fHww' alt='' srcSet=''></img>
                </div>
        </>

    )
}

export default Header
