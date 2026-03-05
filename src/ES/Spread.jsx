import React from 'react'

export default function Spread() {
    const number=[1,2,3]
    const newNumber =[...number,4,5,6,]
  return (
    <div>
        {newNumber}
    </div>
  )
}
