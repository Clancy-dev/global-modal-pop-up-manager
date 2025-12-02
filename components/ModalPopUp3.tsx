import { ArrowBigLeft, Image, X } from 'lucide-react'
import React from 'react'

export default function ModalPopUp3({setPopUp}:{setPopUp:React.Dispatch<React.SetStateAction<string | null>>}) {
  return (
    <div className='w-full h-screen bg-[#00000093] fixed flex items-center justify-center'>
      <div className='w-[30%] h-[80vh] bg-white rounded'>
      {/* a simple header for the pop up */}
      <div className='w-full h-[10vh] flex items-center justify-end px-6'>
        {/* The X is responsible for closing the pop up */}
        {/* The X is Coming from Lucide react icons */}
        <X onClick={()=>setPopUp(null)} className='cursor-pointer'/>
      </div>
      {/* The body for the Pop up */}
      <div className='w-full h-[60vh] px-6 py-2 flex items-center justify-center gap-4 flex-col text-2xl'>
          My Single Image is here

      </div>
      <div className='w-full h-[10vh] flex items-center justify-start px-6'>
       {/* The button to take me backwards  to the second pop up*/}
         <button onClick={()=>setPopUp("popUpTwo")} className='px-4 py-2 bg-white border rounded flex gap-2 cursor-pointer'>
            <ArrowBigLeft/> Go Back
        </button>

      </div>
    

      </div>

     </div>
  )
}
