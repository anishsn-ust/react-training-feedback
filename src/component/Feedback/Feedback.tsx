
import type { FeedbackModel } from "../../model/feedback.model";
import "./Feedback.css";
type Props = {
    onFeedBackClick:  (label: string)=>any
    list: FeedbackModel[]
}

const Feedback: React.FC<Props> = ({onFeedBackClick, list}) => {
  
  return (
    <ul className="feedback-icons">{list.map((item,index)=>(<li key={index}><button key={`key-${index}`} name={item.label} onClick={()=>onFeedBackClick(item.label)} >{item.label}{item.icon}</button></li>))}</ul>
  )
}



export default Feedback