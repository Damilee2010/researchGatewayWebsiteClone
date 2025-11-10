import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import Research from './Research';

function App() {
  const [count, setCount] = useState(0)

  return (
    // <section className="bg-linear-to-t from-blue-300 to-pink-100 h-screen flex flex-col items-center justify-center">
    //   <div className='flex gap-6 justify-center items-center m-4'>
    //     <a href="https://vite.dev" target="_blank">
    //       <img src={viteLogo} className="logo" alt="Vite logo" />
    //     </a>
    //     <a href="https://react.dev" target="_blank">
    //       <img src={reactLogo} className="logo react" alt="React logo" />
    //     </a>
    //   </div>
    //   <h1 className='font-bold text-xl'>Vite + React</h1>
    //   <div className="flex flex-col items-center justify-center p-4 my-4 space-y-10">
    //     <button onClick={() => setCount((count) => count + 1)} className='bg-white h-[50px] w-max px-6 rounded-xl cursor-pointer hover:bg-gray-100 transition active:bg-gray-200 hover:shadow-md'>
    //       count is {count}
    //     </button>
    //     <p>
    //       Edit <code>src/App.jsx</code> and save to test HMR
    //     </p>
    //   </div>
    //   <p className="read-the-docs">
    //     Click on the Vite and React logos to learn more
    //   </p>
    // </section>
    <Research />
  )
}

export default App
