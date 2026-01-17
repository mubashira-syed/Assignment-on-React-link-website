import React from 'react'
// import Navbar from './components/Navbar';
// /src/Pages/About.jsx
import './Aboutme.css'
import Carousel from 'react-bootstrap/Carousel';
import Navbar from '../components/Navbar';
import Footerbb from '../components/Footer';


function Aboutme () {
  return (
    <div>
 <Navbar/>
    



   {/* <h2 style={{marginTop:"290px"}}>About Me</h2>
      <p>This is the About Me page.</p>
      */}

      
     <Carousel data-bs-theme="dark">
       
      <Carousel.Item interval={500}>
        <div className='imgcrousels'>
        <img
          className="d-block  w-10 h-10"
          src="https://easternfashion.pk/cdn/shop/files/30_77656094-bd67-4a27-96c8-0967bece6329.jpg?v=1686038279"
          alt="First slide"
        />
        <img
          className="d-block  w-10 h-10"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-XgObz3ceJq7nY1LKWGQ-DV5-e_yMtBjO1g&s"
          alt="First slide"
        />
        <img
          className="d-block  w-10 h-10"
          src="https://cdn.shopify.com/s/files/1/2337/7003/articles/4x5-Blog-image_1.jpg"
          alt="First slide"
        />
        </div>
        <Carousel.Caption>
         
          <h5>New arrivals</h5>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item interval={600}>
        <div className='imgcrousels'>
        <img
          className="d-block  w-10 h-10"
          src="https://saraclothes.com/cdn/shop/products/1O9A9314.jpg?v=1708290151"
          alt="First slide"
        />
        <img
          className="d-block  w-10 h-10"
          src="https://cdn.shopify.com/s/files/1/0341/9632/4484/files/tile_91d8775d-9741-4fcf-bbff-178e0c996ca3.jpg?v=1726920358"
          alt="First slide"
        />
         <img
          className="d-block  w-10 h-10"
          src="https://i.pinimg.com/564x/06/d9/64/06d9646bc81e354e47e8ba0fb106ab6d.jpg"
          alt="First slide"
        />
        </div>
        <Carousel.Caption>
          <h5>New arrivals</h5>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
       <div className='imgcrousels'>
        <img
          className="d-block  w-10 h-10"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZf_78I8W4OPXlGR0_a2YzAG4MzhANlNjPZA&s"
          alt="First slide"
        />
        <img
          className="d-block  w-10 h-10"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdg0ReQhsSxA-Md5FqN_g60RsRMrrAhn8tMQ&s"
          alt="First slide"
        />
         <img
          className="d-block  w-10 h-10"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8tK4Qfm4Gr1F8tL6gm2eXxoDMmMh3adqEjw&s"
          alt="First slide"
        />
        </div>
        <Carousel.Caption>
         <h5>New arrivals</h5>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
<br />
<div className='aboutmebigdiv'>
  <div className='aboutmesmdiv'>
    <div className='aboutmeimgdiv1'>
      {/* <img className='aboutmeimg1' src="https://pk.khaadi.com/dw/image/v2/BJTG_PRD/on/demandware.static/-/Sites-khaadi-master-catalog/default/dw848a651d/images/hi-res/a22-26-117fj1_multi_2.jpg?sw=400&sh=600" 
      alt="" height={"400px"} width={"300px"} /> */}
    </div>
    <div className='aboutmetextdiv'>
      <h6>Printed | Mesuri Dobby <br />
Fabrics 3 Piece</h6>
      <p>PKR 6,000</p>

    </div>
  </div>

<div className='aboutmesmdiv'>
    <div className='aboutmeimgdiv2'></div>
    <div className='aboutmetextdiv'>
       <h6>Printed | Mesuri Dobby <br />
Fabrics 3 Piece</h6>
      <p>PKR 6,000</p>
    </div>
  </div>

<div className='aboutmesmdiv'>
    <div className='aboutmeimgdiv3'></div>
    <div className='aboutmetextdiv'>
       <h6>Printed | Mesuri Dobby <br />
Fabrics 3 Piece</h6>
      <p>PKR 6,000</p>
    </div>
  </div>

  
  <div className='aboutmesmdiv'>
    <div className='aboutmeimgdiv4'></div>
    <div className='aboutmetextdiv'>
       <h6>Printed | Mesuri Dobby <br />
Fabrics 3 Piece</h6>
      <p>PKR 6,000</p>
    </div>
  </div>



</div>
{/* aboutmebigdiv end here */}
  <Footerbb/>  
    </div>
  
  )

  
}

    // <Carousel data-bs-theme="dark">
    //   <Carousel.Item>
    //     <img
    //       className="d-block w-100"
    //       src="src\assets\p 5 b.PNG"
    //       alt="First slide"
    //     />
    //     <Carousel.Caption>
    //       <h5>First slide label</h5>
    //       <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
    //     </Carousel.Caption>
    //   </Carousel.Item>
    //   <Carousel.Item>
    //     <img
    //       className="d-block w-100"
    //       src="src\assets\p 1 b.PNG"
    //       alt="Second slide"
    //     />
    //     <Carousel.Caption>
    //       <h5>Second slide label</h5>
    //       <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
    //     </Carousel.Caption>
    //   </Carousel.Item>
    //   <Carousel.Item>
    //     <img
    //       className="d-block w-100"
    //       src="src\assets\p 3 b.PNG"
    //       alt="Third slide"
    //     />
    //     <Carousel.Caption>
    //       <h5>Third slide label</h5>
    //       <p>
    //         Praesent commodo cursus magna, vel scelerisque nisl consectetur.
    //       </p>
    //     </Carousel.Caption>
    //   </Carousel.Item>
    // </Carousel>

export default  Aboutme