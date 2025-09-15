import React from 'react'
import "./Acknowledge.css"
type Props = {
    msg: string
}
const Acknowledge:React.FC<Props> = ({msg}) => {
  return (
    <div className='message' data-testid="msg">{msg}</div>
  )
}

export default Acknowledge