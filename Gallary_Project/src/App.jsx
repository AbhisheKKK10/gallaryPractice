import axios from 'axios';
import {useState, useEffect } from 'react';
import Cards from './components/Cards';

const App = () => {

  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)

  const getData = async  () => { 
  const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`);
  setUserData(response.data)}

useEffect(function() {
  getData()
},[index])

let printUserData = <h3 className="text-white text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">Loading...</h3>

if (userData.length > 0) {
  printUserData = userData.map(function(elem, idx){

    return <div key={idx}>
    <Cards elem={elem} />
    </div>
})}


  return (
    <div className="min-h-screen overflow-auto p-4 font-bold bg-black">
     <div className=' flex gap-4 p-2 flex-wrap justify-between shadow-amber-600 shadow-lg rounded-lg'>
      {printUserData}
    </div>

    <div className='flex gap-4 mt-4 items-center justify-center'>
      <button 
      style={{visibility: index > 1 ? 'visible' : 'hidden'}}
      onClick={() =>{
        if (index > 1) {
          setIndex(index - 1)
        setUserData([])
        }
      }} className='bg-amber-500 hover:bg-amber-600 cursor-pointer text-white text-sm py-2 px-4 rounded active:scale-95'>
        Prev
      </button>

<h4 className='text-gray-400 text-lg font-bold'>page {index}</h4>

      <button onClick={() => {
setUserData([])
        setIndex(index + 1);
        
        
      }}
       className='bg-amber-500 hover:bg-amber-600 cursor-pointer text-white text-sm py-2 px-4 m-4 rounded active:scale-95'>
        Next
      </button>
    </div>
    
    </div>
  );
}

export default App;
