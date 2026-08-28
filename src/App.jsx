import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Gallerycard } from './component/Gallerycard'
import axios from 'axios'

function App() {
  const [data, setData] = useState([])
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(4)
  
  const getData = async () => {
    try {
      const result = await axios.get(`https://picsum.photos/v2/list?page=${page}&limit=${limit}`)
      // console.log(result.data);
      setData(result.data)
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getData()

  }, [page,limit])

  return (

    <div className='h-screen bg-gray-900 flex justify-between flex-col'>
      {/* header  */}
      <div className='bg-black  p-3 rounded-2xl shadow-2xl m-1'>
        <h1 className='text-white text-3xl font-bold'>Gallery App</h1>
      </div>

      {/* Main */}
      <div className=' p-5 card-Parent flex justify-around gap-5 flex-wrap overflow-y-auto'>
        {data.length > 0 ? data.map((item) => <Gallerycard data={item} />) : <p className='text-white text-2xl text-center'>Loading....</p>}
      </div>

      {/* footer */}
      <div className='bg-black  p-3 rounded-2xl flex flex-col'>
        <Footer setPage={setPage} setLimit={setLimit} />
      </div>
    </div>
  )
}

export default App

const Footer = ({ setPage , setLimit }) => {
  return (
    <div className='text-white font-bold text-2xl flex gap-3 justify between'>
       <div>
      <h2>Pages :</h2>
          </div>
        <div className=' flex gap-5'>
      {[1, 2, 3, 4, 5].map((num) => <button onClick={(event)=> setPage(event.target.textContent) }>{num}</button>)}
      </div>
      <select className='outline-none bg-gray-900 flex justify-between' onChange={(e)=>setLimit(e.target.value)}>
         <option value="3">3</option>
        <option value="6">6</option>
        <option value="9">9</option>
        <option value="12">12</option>
        <option value="16">16</option>
        <option value="20">20</option>
      </select>
    </div>

  )
}
