import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchData } from './redux/action'

function App() {
  const dispatch = useDispatch();
  const { loading, data, error } = useSelector((state)=>state);
  return (
    <div>
      <button onClick={()=>dispatch(fetchData())}>
        Fetch Data
      </button>

      {loading &&<p>Loading...</p>}
      {error &&<p>error:{error}</p>}
      {data &&<p>data:{data}</p>}

    </div>
  )
}

export default App