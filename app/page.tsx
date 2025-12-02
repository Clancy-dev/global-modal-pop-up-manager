"use client"
import Card from '@/components/Card'
import ModalPopUp1 from '@/components/ModalPopUp1'
import ModalPopUp from '@/components/ModalPopUp1'
import ModalPopUp2 from '@/components/ModalPopUp2'
import ModalPopUp3 from '@/components/ModalPopUp3'
import { X } from 'lucide-react'
import React, { useState } from 'react'

export default function page() {
  // popUp is going be either any of these "popUpOne","popUpTwo", "popUpThree", if it is not any of these it will be null
  //global state to manage all the Pop Ups
  const [popUp,setPopUp] = useState<string | null>(null)


  return (
    <div className='w-full h-screen bg-orange-500 flex items-center justify-center relative'>

      {/* The Card is here */}
     <Card setPopUp={setPopUp}/>

     {/* The Pop Up 1*/}
     {/* To ensure that Modal Pop Up only appears when the state is Open is True */}
     {
      popUp ==="popUpOne" && <ModalPopUp1 setPopUp={setPopUp}/>
     }

     {/* The Pop Up 2 */}
     {
      popUp ==="popUpTwo" && <ModalPopUp2 setPopUp={setPopUp}/>
     }

     {/* The Pop Up 3 */}
     {
      popUp ==="popUpThree" && <ModalPopUp3 setPopUp={setPopUp}/>
     }
      
    </div>
  )
}
