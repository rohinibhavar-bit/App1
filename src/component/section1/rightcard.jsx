import React from 'react'

function Rightcard(props) {
  return (
    <div className='relative  h-100  w-64  flex flex-col rounded-2xl overflow-hidden '>
      <img className="w-full h-full object-cover"
       src={props.src}/>
      <div className='absolute  top-0 left-0  w-full h-full justify-between p-4 flex flex-col'> 
       <h4 className="w-10 h-10 flex items-center justify-center bg-white rounded-full font-bold"> {props.id}</h4>
        <div>
            <p className="text-white pt-1.5">{props.des}</p>
        </div>
       <div><button className='bg-blue-400 color-white px-3 py-1 rounded-full text-sm'>{props.tag}</button></div>

      </div>
    </div>
    
  )
}

export default Rightcard
