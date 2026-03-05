import React from 'react'

export default function Arrow() {
   // function click(){
     //   alert("Hello")
    //}

const click=(place)=>{
    alert("Hello"+place)
}

  return (
<div>
    <div>Arrow</div>
    <button onClick={ ()=>click('Puttur')}>Click Me </button>
</div>
  )
}
