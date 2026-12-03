import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addFriend, increaseCount, increaseCountBy, minusCount } from '../redux/appSlice'

function Home() {
  const [number, setnumber] = useState(0)
  const [friendName, setFriendName] = useState("")
  const count = useSelector(state=>state.app.count)
  const firstname = useSelector(state=>state.app.firstname)
  const friends = useSelector(state=>state.app.friends)
  const dispatch =useDispatch()
  return (
    <div>
      <input type="number" placeholder="increase Number" onChange={(e)=>setnumber(e.target.value)}/>
      <input type="text" placeholder="Friend Name" onChange={(e)=>{setFriendName(e.target.value)}}/>
      <h1>{count}</h1>
      <h1>{firstname}</h1>
      <h1>{friends.join(",")}</h1>
      God is the greatest

      <div>
        <button className='btn btn-dark' onClick={()=>dispatch(increaseCount())}>+</button>
        <button className='btn btn-dark' onClick={()=>dispatch(minusCount())}>-</button>
        <button className='btn btn-dark' onClick={()=>dispatch(increaseCountBy(Number(number)))}>{number}</button>
        <button className='btn btn-dark' onClick={()=>dispatch(addFriend(friendName))}>Add Friend</button>
      </div>
    </div>
  )
}

export default Home