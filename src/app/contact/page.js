export default function Contact(){
    return(  
     <div id="Contact" className="space">
        <h3>CONTACT</h3>
        <div className="contact">
            <input type="text" placeholder="Name" name="username" className="contact-input"/>
            <textarea name="comment" id="" className="contact-input" rows="7" placeholder="Comment"></textarea>
            <input type="button" value="Send" className="contact-bottom" />
        </div>
    </div>
    )
}