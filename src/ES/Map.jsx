import React from 'react'

export default function Map() {
    const fruits=["Apple","Mango","Banana"]
    //sytax
    //{arrayVariable.map{arrowfunction}}
  return (
    <div>
        {fruits.map((item)=>(
           <div>{item}</div> 
        ))}
    </div>
  )
}
