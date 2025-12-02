import { ArrowBigLeft, Image, X } from 'lucide-react'
import React from 'react'

export default function ModalPopUp2({setPopUp}:{setPopUp:React.Dispatch<React.SetStateAction<string | null>>}) {
  return (
    <div className='w-full h-screen bg-[#00000093] fixed flex items-center justify-center'>
      <div className='w-[40%] h-[70vh] bg-white rounded'>
      {/* a simple header for the pop up */}
      <div className='w-full h-[10vh] flex items-center justify-end px-6'>
        {/* The X is responsible for closing the pop up */}
        {/* The X is Coming from Lucide react icons */}
        <X onClick={()=>setPopUp(null)} className='cursor-pointer'/>
      </div>
      {/* The body for the Pop up */}
      <div className='w-full h-[50vh] px-6 py-2 flex items-center justify-center gap-4 flex-col text-2xl'>
          All My Images are here



      </div>
      <div className='w-full h-[10vh] flex items-center justify-between px-6'>
        {/* The button to take me backwards to the 1st pop up */}
         <button onClick={()=>setPopUp("popUpOne")} className='px-4 py-2 bg-white border rounded flex gap-2 cursor-pointer'>
            <ArrowBigLeft/> Go Back
        </button>

        {/* This button is for opening a pop up to view a single image */}
        <button onClick={()=>setPopUp("popUpThree")} className='px-4 py-2 bg-white border rounded flex gap-2 cursor-pointer'>
            <Image/> View Single image
        </button>

      </div>
    

      </div>

     </div>
  )
}
