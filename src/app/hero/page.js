import Image from "next/image"
import hero from "../../../public/img/png.png"
 
 function Hero() {
return(
    <div id="Home">
        <div className="hero_content">
            <Image src={hero} alt="user" />
            <h1>Hi,I'm Marco</h1>
            <p>I work as a Web Developer</p>
            <p>Building real-world technologhy solutions with WebDevelopment</p>

            <a href="img/COUPON.pdf" className="bottom" download="Marco.cv"><i className="bi bi-arrow-bar-down"></i> Download CV </a>

            <div className="socials">
                <p><a href="#"><i className="bi bi-facebook"></i></a></p>
                <p> <a href="#"> <i className="bi bi-youtube"></i></a></p>
                <p> <a href="#"><i className="bi bi-github"></i></a></p>
            </div>
        </div>
    </div>
)
 }

 export default Hero