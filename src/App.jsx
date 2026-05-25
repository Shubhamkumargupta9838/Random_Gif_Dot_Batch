import { useState } from 'react'
import Random from './components/Random'
import Tag from './components/Tag'

function App() {

  return (
    <div className='w-full h-screen flex flex-col background overflow-x-hidden items-center'>
      <h1 className='   w-11/12 text-center mt-[40px] px-10 py-2 
       text-4xl bg-white text-black rounded-lg font-bold'>RANDOM GIFS</h1>
      <div className='flex flex-col w-full items-center mt-[40px] gap-y-10 '> 
        <Random/>
        <Tag/>
      </div>
    </div>
  )
}

export default App
