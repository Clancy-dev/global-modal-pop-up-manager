import { ArrowBigLeft, Image, X } from 'lucide-react'
import React from 'react'

export default function ModalPopUp1({setPopUp}:{setPopUp:React.Dispatch<React.SetStateAction<string | null>>}) {
  return (
    <div className='w-full h-screen bg-[#00000093] fixed flex items-center justify-center'>
      <div className='w-1/2 h-[60vh] bg-white rounded'>
      {/* a simple header for the pop up */}
      <div className='w-full h-[10vh] flex items-center justify-end px-6'>
        {/* The X is responsible for closing the pop up */}
        {/* The X is Coming from Lucide react icons */}
        <X onClick={()=>setPopUp(null)} className='cursor-pointer'/>
      </div>
      {/* The body for the Pop up */}
      <div className='w-full h-[40vh] px-6 py-2 flex items-center justify-center gap-4 flex-col'>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis assumenda distinctio, quae ex ullam dolorum quos cumque numquam, quisquam rerum dolor quod, dignissimos incidunt reprehenderit quidem dolorem magni fugit mollitia.</p>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsum incidunt fuga perspiciatis illo, optio eligendi mollitia? Sed, vitae atque expedita iste quaerat qui fugit aliquid autem cupiditate magni eos dignissimos?</p>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsum incidunt fuga perspiciatis illo, optio eligendi mollitia? Sed, vitae atque expedita iste quaerat qui fugit aliquid autem cupiditate magni eos dignissimos?</p>



      </div>
      <div className='w-full h-[10vh] flex items-center justify-between px-6'>
        {/* The button to take me backwards */}
         <button onClick={()=>setPopUp(null)} className='px-4 py-2 bg-white border rounded flex gap-2 cursor-pointer'>
            <ArrowBigLeft/> Go Back
        </button>


        {/* This button is for opening a pop up to view all the images , Modal Pop 2*/}
        <button onClick={()=>setPopUp("popUpTwo")} className='px-4 py-2 bg-white border rounded flex gap-2 cursor-pointer'>
            <Image/> View All Images
        </button>

      </div>
    

      </div>

     </div>
  )
}
