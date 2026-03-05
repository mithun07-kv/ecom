import React from 'react'

export default function Variable() {
    // keyboard valiableName = value
    var a = 10 //bid, function - scope, reassigned
    a=20
    let b = 20 //block - scope, 
    const c = 30 //block scope,
  return (
    <div>
      {a}
    </div>
  )
}