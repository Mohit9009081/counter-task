import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
     
     <div className='text-center  border-2 rounded-xl bg-gray-100 w-100 p-10 mx-auto mt-10'> 
   
      <p className=' text-2xl mb-2'>  Count is : {count}</p>
      <div>
        <button className='border m-2 bg-green-600 text-white rounded-xl p-2 font-semibold' onClick={() => setCount((count) => count + 1)}>
        Add
        </button>
         <button className='border m-2 bg-blue-600 text-white rounded-xl p-2 font-semibold' onClick={() => setCount((count) => count - 1)}>
        Sub
        </button>
         <button className='border m-2 bg-red-600 text-white rounded-xl p-2 font-semibold' onClick={() => setCount(0)}>
          Reset
        </button>
       
      </div></div>
     
    </>
  )
}

export default App
