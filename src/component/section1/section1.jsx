import React from 'react'
import Navbar from './navbar'
import Leftcontent from './leftcontent'
import Pagecontent from './pagecontent'

function Section1() {
  return (
    <div className='h-screen w-full bg-black'>
      <Navbar />
     <Pagecontent />
    </div>
  )
}

export default Section1
