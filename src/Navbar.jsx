import React from 'react'

const Navbar = () => {
  return (
    <>
    <nav className='w-full h-14 bg-indigo-400 flex justify-between items-center px-4 md:px-4'>
        <div className='text-2xl text-indigo-700 font-bold'>
            Pw Skills
        </div>
        <div className='md:flex hidden font-semibold gap-10'>
            <a href='#home'>Home</a>
            <a href='#about'>About</a>
            <a href='Contact'>Contact us</a>
        </div>
        <div className='hidden md:block px-2 py-2 bg-amber-700 rounded-3xl text-white border-indigo-950 font-bold cursor-pointer'>Login/SignUp</div>
         <div className='md:hidden'>
            <a className ='text-4xl' href='#'>&#8801;</a>
         </div>
    </nav>
    </>
  )
}

export default Navbar
