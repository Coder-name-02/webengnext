"use client"

import { useState } from "react"

export default function Nav(){

 const [open,setOpen]=useState(false)


    return(
          <nav>
        <a href="#">
            <h2 id="logo">Logo</h2>
        </a>

        <div className="hamburger" id="hamburger" onClick={()=>setOpen(!open)}>
            <span></span>  <span></span>  <span></span>
        </div>

        <ul className={`nav-item ${open? "active" : ""}`} >
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/skills">Skills</a></li>
            <li><a href="/contact">Contact</a></li>
        </ul>
    </nav>
    )
}