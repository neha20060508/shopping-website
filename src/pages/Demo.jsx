import Seller from "./Seller";
import Store from "./Store";

function Demo(){
    return(

    
        <>
        <section className=" home">
            <div className="container">
                <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <a className="navbar-brand" href="#">Navbar</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#">Home</a>
        </li>
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#">About</a>
        </li>
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#">Checkouts</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#">Link</a>
        </li>
        <li className="nav-item Seller">
          <a className="nav-link Seller-toggle" href="#" role="button" data-bs-toggle="Seller" aria-expanded="false">
            Contact
          </a>
          
        </li>
       
      </ul>
      <form className="d-flex" role="search">
        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button className="btn btn-outline-success" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
                <div className="row">
                    <div className="col-6" sm-12 md-6 lg-6>
                        <br></br>
                        <br></br>
                        <br></br>

                        <span className="mynew">New Arrivals</span>
                        <br></br>
                        <br></br>
                        
                        <h1><b>Discover Our <span className="latest">Latest</span> Collections</b></h1>
                        <br></br>
                        
                       <p className="hello">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Officia, esse! Eveniet unde quas perferendis et nostrum quis quibusdam deserunt totam, minus, corporis dolor voluptatem accusantium, quaerat maxime obcaecati illo non!</p>
                       <br></br>
                        
                       
                        <button>Shop New Arrivalsss <i className="bi bi-arrow-right"></i></button>
                    </div>
               

                <div className="col-6-sm-12 col-md-6 col-lg-6">
                    <div className="row">
                        <div className="col-6">
                            <div className="card" >
  <img src="https://rukminim2.flixcart.com/image/480/640/xif0q/sling-bag/8/i/w/women-sling-bag-trendy-designer-sling-bag-for-women-1-5-woman-original-imahff5hetxdrutz.jpeg?q=90"  className="card-img-top" alt="..."></img>
  <div className="card-body">
    <h5 className="card-title">Modern style</h5>
    <p className="card-text"> $79.99.</p>
    


  
</div>
                        </div>
                    </div>
                    <div className="col-6-sm-12 col-md-6 col-lg-6">
                            <div className="card" >
  <img src="https://www.estre.in/cdn/shop/files/1-min_1a7b23d8-e00c-4bca-86fe-9c65a55bcd1d.png?v=1743763634"  className="card-img-top" alt="..."></img>
  <div className="card-body">
    <h5 className="card-title">Casual collection </h5>
    <p className="card-text"> $64.99.</p>
    


  
</div>
                        </div>
                    </div>
                </div>
                <div className="row">
                        <div className="col-6-sm-12 col-md-6 col-lg-6">
                            <div className="card" >
  <img src="https://safaribags.com/cdn/shop/files/Artboard10_2fbb4823-3770-4948-9391-39b77c598723_1200x.jpg?v=1778234962"  className="card-img-top" alt="..."></img>
  <div className="card-body">
    <h5 className="card-title">Premium Design</h5>
    <p className="card-text"> $99.99.</p>
    


  
</div>
                        </div>
                    </div>
                    <div className="col-6">
                            <div className="card" >
  <img src="https://m.media-amazon.com/images/I/81C+A+gWaIL._AC_UY1100_.jpg"  className="card-img-top" alt="..."></img>
  <div className="card-body">
    <h5 className="card-title">Premium Design</h5>
    <p className="card-text"> $99.99.</p>
    


  
</div>
                        </div>
                    </div>
                   
                
            </div>
             </div>
            </div>

          </div>  



        
        </section>

        
       

        <Store/>
        <Seller/>
      
        </>
    )

    
}   
export default Demo;
