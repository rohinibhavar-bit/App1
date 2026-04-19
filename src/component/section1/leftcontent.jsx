import React from 'react'
import { ArrowUpRight } from 'lucide-react'

function Leftcontent() {
  return (
    <div className='h-[80vh] w-1/4 bg-white-400 mx-10 mb-1.5 mt-8 flex flex-col justify-between p-10 rounded-2xl'>
      
      <div className='font-bold text-4xl text-white'>
        Prospective   Customer  Segmentation
      </div>

      <p className='text-white' >
        dentify and group potential customers based on behavior, preferences, and demographics to target them more effectively.
      </p>

      <ArrowUpRight className='text-white'  size={124} strokeWidth={1.75} />

    </div>
  )
}

export default Leftcontent

