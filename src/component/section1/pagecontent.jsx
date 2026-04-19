import React from 'react'
import Leftcontent from './leftcontent'
import Rightcontent from './rightcontent'

function Pagecontent() {
  return (
    < div className='flex'>
      <Leftcontent />
     <div className="flex gap-3 overflow-x-auto ml-1">
      <Rightcontent />
</div>
    </div>
  )
}

export default Pagecontent
