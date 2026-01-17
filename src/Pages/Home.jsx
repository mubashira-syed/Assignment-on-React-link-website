import { Fullscreen, Radius } from 'lucide-react'
import React from 'react'
import './Home.css'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';



function Home() {
  return (
    
    <div>   

      <h1 className='homeh1'>SAADI</h1>
      <img src={"https://www.khaadi.com/on/demandware.static/-/" +
"Library-Sites-KhaadiSharedLibrary/default/dwf2b4ade8/" +
"images/splash/splash-img-desktop.jpg"}  alt="no image found"  height={500} width={1300} />

<ul>
 <li> <Link to='/Aboutme'> Pakistan</Link>    <img src="src/assets/earth-ball-school-education_23-2151848239.avif" height="20px"  width="20px" alt="" />
      </li>
 <li>India <img src="src/assets/earth-ball-school-education_23-2151848239.avif" height="20px"  width="20px" alt="" /></li>
 <li>UAE <img src="src/assets/earth-ball-school-education_23-2151848239.avif" height="20px"  width="20px" alt="" /></li>
 <li>America <img src="src/assets/earth-ball-school-education_23-2151848239.avif" height="20px"  width="20px" alt="" /></li>
 <li>London <img src="src/assets/earth-ball-school-education_23-2151848239.avif" height="20px"  width="20px" alt="" /></li>
</ul>
 {/* <select name="" id="">
      <option value="English">Pakistan</option>
      <option value="Urdu">india</option>
      <option value="French">UAE</option>
      <option value="Arabic">America</option>
      <option value="Spanish">London</option>
    </select> */}



   <div className='largcontainer' style={{display:'flex', flexWrap:'wrap', justifyContent:'center'}}>
    <Card style={{ width: '18rem', display: 'flex', margin: '10px' }}>
      <Card.Img variant="top"  />
      <img className="p1a " src="src\assets\p 2 a.PNG"  alt="" />
      <Card.Body>
        <Card.Title></Card.Title>
        <Card.Text>
          <p> Printed | Lawn
           Fabrics 2 Piece | Top and Bottom </p>
           <p><p style={{ textDecoration: 'line-through' }}>PKR 3,000</p> PKR 1,950  </p>
           <div style={{borderRadius: '35%', backgroundColor: 'orange', color: 'white', padding: '5px', width: '50px', textAlign: 'center'}}>35%off</div>
        </Card.Text>
        <Button style={{padding:"2px", font:"2px",backgroundColor: 'orange',border: 'none'}}>Add to cart</Button>
      </Card.Body>
      </Card>
<div className='smallcontainer'>
       <Card style={{ width: '18rem', display: 'flex', margin: '10px' }}>
      <Card.Img variant="top"  />
      <img className="p2a" src="src\assets\p 1 b.PNG" alt="" />
      <Card.Body>
        <Card.Title></Card.Title>
        <Card.Text>
         <p> Printed | Lawn
           Fabrics 2 Piece | Top and Bottom </p>
           <p><p style={{ textDecoration: 'line-through' }}>PKR 3,000</p> PKR 1,950  </p>
           <div style={{borderRadius: '35%', backgroundColor: 'orange', color: 'white', padding: '5px', width: '50px', textAlign: 'center'}}>35%off</div>
        </Card.Text>
        <Button style={{padding:"2px", font:"2px",backgroundColor: 'orange',border: 'none'}}>Add to cart</Button>
      </Card.Body>
    </Card>
    </div>
    <div className='smallcontainer'>
       <Card style={{ width: '18rem', display: 'flex', margin: '10px' }}>
      <Card.Img variant="top" />
      <img className="p3a" src="src\assets\p 3 a.PNG" alt="" />
      {/* <img className="p1b " src="src\assets\p 1 b.PNG" alt="" /> */}
      <Card.Body>
        <Card.Title></Card.Title>
        <Card.Text>
           <p> Printed | Lawn
           Fabrics 2 Piece | Top and Bottom </p>
           <p><p style={{ textDecoration: 'line-through' }}>PKR 3,000</p> PKR 1,950  </p>
           <div style={{borderRadius: '35%', backgroundColor: 'orange', color: 'white', padding: '5px', width: '50px', textAlign: 'center'}}>35%off</div>
        </Card.Text>
        <Button style={{padding:"2px", font:"2px",backgroundColor: 'orange',border: 'none'}}>Add to cart</Button>
      </Card.Body>
    </Card>
    </div>
    <div className='smallcontainer'>
       <Card style={{ width: '18rem', display: 'flex', margin: '10px' }}>
      <Card.Img variant="top" />
      <img className="p4a" src="src\assets\p 4 a.PNG" alt="" />
      <Card.Body>
        <Card.Title></Card.Title>
        <Card.Text>
          <p> Printed | Lawn
           Fabrics 2 Piece | Top and Bottom </p>
           <p><p style={{ textDecoration: 'line-through' }}>PKR 3,000</p> PKR 1,950  </p>
           <div style={{borderRadius: '35%', backgroundColor: 'orange', color: 'white', padding: '5px', width: '50px', textAlign: 'center'}}>35%off</div>
        </Card.Text>
        <Button style={{padding:"2px", font:"2px",backgroundColor: 'orange',border: 'none'}}>Add to cart</Button>
      </Card.Body>
    </Card>
    </div>
    <div className='smallcontainer'>
       <Card style={{ width: '18rem',  display: 'flex', margin: '10px' }}>
      <Card.Img variant="top"  />
      <img className="p5a" src="src\assets\p 5 a.PNG" alt="" />
      <Card.Body>
        <Card.Title></Card.Title>
        <Card.Text>
          <p> Printed | Lawn
           Fabrics 2 Piece | Top and Bottom </p>
           <p><p style={{ textDecoration: 'line-through' }}>PKR 3,000</p> PKR 1,950  </p>
           <div style={{borderRadius: '35%', backgroundColor: 'orange', color: 'white', padding: '5px', width: '50px', textAlign: 'center'}}>35%off</div>
        </Card.Text>
        <Button style={{padding:"2px", font:"2px",backgroundColor: 'orange',border: 'none'}}>Add to cart</Button>
      </Card.Body>
    </Card>
    </div>
    <div className='smallcontainer'>
       <Card style={{ width: '18rem', display: 'flex', margin: '10px' }}>
      <Card.Img variant="top"  />
      <img className="p6a" src="src\assets\p 6 a.PNG" alt="" />
      <Card.Body>
        <Card.Title></Card.Title>
        <Card.Text>
         <p> Printed | Lawn
           Fabrics 2 Piece | Top and Bottom </p>
           <p><p style={{ textDecoration: 'line-through' }}>PKR 3,000</p> PKR 1,950  </p>
           <div style={{borderRadius: '35%', backgroundColor: 'orange', color: 'white', padding: '5px', width: '50px', textAlign: 'center'}}>35%off</div>
        </Card.Text>
        <Button style={{padding:"2px", font:"2px",backgroundColor: 'orange',border: 'none'}}>Add to cart</Button>
      </Card.Body>
    </Card>
   
    </div>
 
    </div>

    
    </div>

  )
}

export default Home