import { useState } from 'react'
import './App.css'
import Feedback from './component/Feedback/Feedback'
import Acknowledge from './component/Acknowledge/Acknowledge';
import { feedback } from './service/feedback.service';

function App() {

  const [next, setNext]= useState(false);
  const [acknowledgeMsg, setAcknowledgeMsg]=useState("")
  
  const onFeedBackClick=(label: string)=>{
    setNext(true);
    const selectedObj:any= feedback.find((item)=>item.label===label);
    setAcknowledgeMsg(selectedObj?.message);
  }
  
  return (
    <div className='container'>
    {!next?(<Feedback onFeedBackClick={onFeedBackClick} list={feedback}></Feedback>)
   :(<Acknowledge msg={acknowledgeMsg}></Acknowledge>)
  }
    </div>
  )
}

export default App

