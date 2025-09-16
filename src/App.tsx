import { useState } from 'react';
import './App.css'
import { useFetch } from './hooks/useFetch';
import type { Comment } from './model/comment.model';

function App() {
const [searchText, setSearchText] = useState("");
let { data, loading, error } = useFetch(`https://jsonplaceholder.typicode.com/todos/${searchText}`);


  return (
    <>
      <div className="App">
        <h1>Fetch Data Example</h1>
        <input type="text" placeholder='Enter todo id (1-200)' value={searchText} onChange={(e) => (setSearchText(e.target.value))} />
      </div>
      {loading ? (<p>Loading...</p>):null}
      {error && <p>Error: {error}</p>}
      {data && <div>Todo: { Array.isArray(data) ? data.map((item:Comment) =>(
        <div key={item?.id}>{item.id} {item.title}</div>
      )) : <div key={data.id}>{data.id} {data.title}</div>} </div>}
    </>
  )
}

export default App

