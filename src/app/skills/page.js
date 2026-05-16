"use client"

import React from "react"
import { useEffect,useRef } from "react"
import Image from "next/image"
import html from "../../../public/img/html.png"


export default function Skills() {

const  skillRef=useRef(null);
const hasAnimated=useRef(false);

useEffect(()=>{
    
const animationSkills= () =>{

    const fills=skillRef.current.querySelectorAll(".progress-fill")

    fills.forEach( (fill) =>{
        const targetWidth=parseInt(fill.dataset.width,10)

        const percentText =fill
        .closest(".skills-content")
        .querySelector(".percent");
     
        let current=0;

        //animate bar
        setTimeout(() => {
            fill.style.width=targetWidth+"%"
        },200);

        //animate num
        const counter=setInterval(()=>{
            if(current>=targetWidth){
                clearInterval(counter);
                percentText.textContent=targetWidth+"%"
                return
            }
            percentText.textContent=current+"%"
            current++

        },15)

    })
}
   

//obserwver

const observer=new IntersectionObserver(
   entries =>{
   // console.log(entries)
    if(entries[0].isIntersecting && !hasAnimated.current){
    
      
         animationSkills()
           hasAnimated.current=true
        observer.disconnect
    }
   },{threshold:0.4}
)

if(skillRef.current){
    observer.observe(skillRef.current)
}

 return ()=>observer.disconnect()
},[])


    return(
          <div id="Skills" className="space" ref={skillRef}>
        <h3>SKILLS</h3>
        <div className="skill-box">

            <div className="skills-set">
                <Image src={html} alt="" />
                <div className="skills-content">
                    <div className="skills-name">
                        {/* <!-- skills name --> */}
                        <p>HTML</p>
                        <p className="percent">0%</p>
                    </div>
                    {/* <!-- progress bar --> */}
                    <div className="progress-bar">
                        <div className="progress-fill" data-width="75"></div>
                    </div>
                </div>
            </div>

            <div className="skills-set">
               <Image src={html} alt="" />
                <div className="skills-content">
                    <div className="skills-name">
                        {/* <!-- skills name --> */}
                        <p>HTML</p>
                        <p className="percent">0%</p>
                    </div>
                    {/* <!-- progress bar --> */}
                    <div className="progress-bar">
                        <div className="progress-fill" data-width="90"></div>
                    </div>
                </div>
            </div>

            <div className="skills-set">
                <Image src={html} alt="" />
                <div className="skills-content">
                    <div className="skills-name">
                        {/* <!-- skills name --> */}
                        <p>HTML</p>
                        <p className="percent">0%</p>
                    </div>
                    {/* <!-- progress bar --> */}
                    <div className="progress-bar">
                        <div className="progress-fill" data-width="75"></div>
                    </div>
                </div>
            </div>

        </div>
        {/* <!-- boot --> */}
        <div className="row">
            <div className="col-lg-4 col-md-4">
                <div className="skills-set-col">
                 <Image src={html} alt="" />
                    <div className="skills-content">
                        <div className="skills-name">
                            {/* <!-- skills name --> */}
                            <p>HTML</p>
                            <p className="percent">0%</p>
                        </div>
                        {/* <!-- progress bar --> */}
                        <div className="progress-bar">
                            <div className="progress-fill" data-width="55"></div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-lg-4 col-md-4">
                <div className="skills-set-col">
                   <Image src={html} alt="" />
                    <div className="skills-content">
                        <div className="skills-name">
                            {/* <!-- skills name --> */}
                            <p>HTML</p>
                            <p className="percent">0%</p>
                        </div>
                        {/* <!-- progress bar --> */}
                        <div className="progress-bar">
                            <div className="progress-fill" data-width="55"></div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-lg-4 col-md-4">
                <div className="skills-set-col">
                   <Image src={html} alt="" />
                    <div className="skills-content">
                        <div className="skills-name">
                            {/* <!-- skills name --> */}
                            <p>HTML</p>
                            <p className="percent">0%</p>
                        </div>
                        {/* <!-- progress bar --> */}
                        <div className="progress-bar">
                            <div className="progress-fill"  data-width="20"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    )
    }