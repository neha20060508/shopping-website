function About(){

    return(
       <>
      
        
       <form>
        <center>
        

        <section className= "A">
            <div>
                <h1>LOGIN PAGE</h1>
                <label><b>Name:</b></label>
                <input type="text" placeholder="Enter your name" id="name" minlength="6" maxlength="15" 
                required="required"></input>
                <br></br>
                <br></br>
                <label><b>Email:</b></label>
                <input type="email" placeholder="Enter your email" id="email" minlength="6" maxlength="15" 
                required="required"></input>
                <br></br>
                <br></br>
                <label><b>Password</b></label>
                <input type="password" placeholder="Enter your password" id="password" minlength="6" maxlength="15" 
                required="required"></input>
                <br></br>
                <br></br>
                <label><b>Contact:</b></label>
                <input type="number" placeholder="Enter your number" id="number" minlength="6" maxlength="15" 
                required="required"></input>
                <br></br>
                <br></br>
                <label><b>Address:</b></label>
                <input type="text" placeholder="Enter your address" id="address" minlength="6" maxlength="15" 
                required="required"></input>
                <br></br>
                <br></br>
                <label><b>Rollno:</b></label>
                <input type="number" placeholder="Enter your rollno:" id="rollno" minlength="2" maxlength="5" 
                required="required"></input>
                <br></br>
                <br></br>
                <label><b>College Name:</b></label>
                <input type="text" placeholder="Enter your college name" id="name" minlength="6" maxlength="15" 
                required="required"></input>
                <br></br>
                <br></br>
                <label><b>Department:</b></label>
                <input type="text" placeholder="Enter your  department name" id="name" minlength="6" maxlength="15" 
                required="required"></input>
                <br></br>
                <br></br>
                
                <input type="checkbox" placeholder="Enter your  department name" id="name" minlength="6" maxlength="15" 
                required="required"></input>
                <span>I have agreed to the terms and conditions of  the above details filled by me</span>
                <br></br>
                <br></br>
                <button>submit</button>
               
            </div>
        </section>
         </center>
        </form>
       </>
    )
}
export default About;
