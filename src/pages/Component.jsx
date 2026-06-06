
function Checkout() {
  return (
    <>
    <section className="component">
        <div className="container">
            <div className="row">
                <div className="col-6">
                    <span className="title">Home/Checkout</span>
                    <h1>Checkout</h1>
                    <form>
                    <span className="title">Customer Information</span>
                    <br></br>
                    
                    <span className="top">Enter the contact details for your order</span>
                    <br></br>
                    <span className="top">Name</span>
                    <br></br>
                    
                    <label className="labels"></label>
                    <input type="text" name="name" placeholder=" your name" required="required" minlength="2" maxlength="15" ></input>
                    <br></br>
                    <br></br>
                    <span className="top">Email</span>
                    <br></br>
                    
                    
                    <label className="top"></label>
                    <input type="email" name="email" placeholder=" Your email " required="required" ></input>
                    <br></br>  
                    <br></br>
                    <span className="top">Phone Number</span>
                    <br></br> 
                    <label className="top"></label>
                    <input type="number" name="phone" placeholder=" your phone number" required="required" ></input>
                    <br></br>
                    <br></br>

                    <button>Continue  to shopping</button>
                    </form>
                  </div>
                  <div className="col-6">
                    <img src="https://cdn.dribbble.com/userupload/9847367/file/original-06e60c48d0521d0bd99b5eba758cb4c3.png?resize=752x&vertical=center" alt="" />

              </div> 
            </div>
        </div>
        </section>

    </>
  );
}
export default Checkout;