import Image from "next/image"
import png2 from "../../../public/img/png2.png"


export default function About() {
    return(
         <div id="About" className="space">
        <h3>ABOUT</h3>
        <div className="about">
            {/* <!-- left --> */}
            <div className="about_left">
                <Image src={png2} alt="png" />
            </div>
            {/* <!-- right --> */}
            <div className="about_right">
                <h4>I'm Marco</h4>
                <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Animi harum praesentium vero eaque sint,
                    doloribus hic natus culpa ipsam assumenda enim, possimus pariatur maiores ipsum ea laborum facere
                    atque quibusdam!</p>
            </div>
        </div>
    </div>
    )
}