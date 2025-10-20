import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [Task, settask] = useState("");
  const [Datas, setdatas] = useState([])
  const handelchange = (e) => {
    settask(e.target.value)

  }
  const handelclick = async () => {
    setdatas({ data:Task })
    console.log(Datas)
    alert("Your data has been Saved !")
    settask(" ")
  }
  const senddata=async()=>{
    const r = await fetch("http://localhost:3000/", 
      {
      method: 'POST', headers: {
        'Content-Type': 'application/json'
      }, 
      body: JSON.stringify(Datas)
    })
    const res = await r.text()
    console.log(res)
  }
  useEffect(() => {
    senddata()
    console.log(Datas)
  }, [Datas])
  return (
    <>
      <div className="container border mx-auto w-8/10 min-h-[80vh] text-center">
        <input className='border my-5 w-8/10 border-green-900 border-3 rounded-2xl p-4 bg-green-400' type="text" placeholder='Enter the data:' value={Task} onChange={handelchange} />
        <div className="button">
          <button className=' p-2 rounded-2xl bg-green-300 ' onClick={handelclick}>Add Data</button>
        </div>
      </div>
    </>
  )
}

export default App
