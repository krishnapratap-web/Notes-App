import { useState } from 'react'


const App = () => {
  const [Title,setTitle] = useState('');
  const [Details,setDetails] = useState('');
  const [tasks,setTasks] = useState([]);
  const Submitted=(e)=>{
    e.preventDefault();

    const copyTask=[...tasks];
    copyTask.push({Title,Details});
    setTasks(copyTask);
    setTitle('');
    setDetails('');
    
  }
  const removeItem= (idx)=>{
    const copyTask = [...tasks];
    copyTask.splice(idx,1);
    setTasks(copyTask);
  }
  return (
    <div className='md:flex bg-black text-white '>  
        <div className='md:w-1/2 px-4 py-5'>
            <form onSubmit={(e)=>{
              Submitted(e);
            }} className='flex flex-col gap-4 '>
                <h3 className='text-3xl font-bold '>Add Note</h3>
                <input type="text" placeholder='Enter Note' value={Title} className='font-medium border px-2 py-2 rounded' onChange={(e)=>{setTitle(e.target.value)}}/>
                <textarea type="text" placeholder='Write Details here' value={Details} className='border px-2 py-2 rounded font-medium' onChange={(e)=>{setDetails(e.target.value)}}/>
                <button className='bg-amber-50 active:scale-95 text-black py-3 rounded font-medium'>Add Note</button>
            </form>
        </div>
      
      


      <div className=' md:border-l border-gray-400 md:w-1/2 h-screen px-4 py-5'>
        <div>
          <h3 className='text-3xl font-bold '>Recent Notes</h3>
        </div>
        <div className='flex flex-wrap pt-5 pb-7 gap-3 h-[90%] overflow-auto '>
          {tasks.map(function(elem,idx){
            return (
              <div key={idx} className='bg-white text-black rounded flex flex-col gap-1 justify-between leading-4 w-40 h-52 pt-6 px-3 bg-cover bg-[url(https://www.pngkey.com/png/detail/93-938720_note-paper.png)]'>
                <div>
                  <h3 className='font-bold text-4xl '>{elem.Title}</h3>
                  <h5 className='text-gray-800 mt-3'>{elem.Details}</h5>
                </div>
                <div>
                  <button onClick={()=>{removeItem(idx)}} className='mb-2 w-full bg-red-900 rounded flex items-center justify-center text-white py-1 active:scale-95'>Delete</button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default App
