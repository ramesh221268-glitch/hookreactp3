import React, { useContext } from 'react'
import {theamprovider} from '../App'

export default function Third() {
 const theam=useContext(theamprovider);
  return (
    <div style={{ border: "1px solid black", padding: "10px", margin: "10px",
        backgroundColor: theam === "light" ? "white" : "black", color: theam === "light" ? "black" : "white" }}
     >Third
    theam:{theam}
    </div>
  )
}
