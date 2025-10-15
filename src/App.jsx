import { useState } from 'react'
import './App.css'
import logo from './assets/logo.png'
import bg1 from './assets/bg0.jpg';
import bg2 from './assets/bg2.jpg'
import bg3 from './assets/bg1.jpg'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="" >
        <nav className="navbar navbar-expand-lg  nav_bg ">
          <div className="container-fluid m">
            <div className="">
              <a href="https://www.instagram.com/catalyst_catalysing_ur_future?utm_source=qr&igsh=MmQwNmE4cGlyeXZi">
                <img width={100} height={80} src={logo} alt="no image" />
                <span className='ml1 fw-bolder ' >Catalysing Your Future</span>


              </a>
            </div>

            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo02" aria-controls="navbarTogglerDemo02" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarTogglerDemo02">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <a className="nav-link active mx-5" aria-current="page" href="#about">About</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link active mx-5" aria-current="page" href="https://wa.me/9847966732" >Contact Us</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link active mx-5" aria-current="page" href="https://www.google.com/maps/place/Catalyst+PSC+Coaching+Center/@12.3230245,75.2869693,19.15z/data=!4m23!1m16!4m15!1m6!1m2!1s0x3ba46100325a0561:0x43a0f2395b59870e!2sWESCO+NEETHI+ELECTRICALS+%26%E2%80%A6!2m2!1d75.2876934!2d12.3229859!1m6!1m2!1s0x3ba47b5db39684e3:0xd26dbd31650a225c!2sCatalyst+PSC+Coaching+Center,+Agri+complex,+bus+stand,+Bheemanady,+Kerala+671314!2m2!1d75.287539!2d12.3230664!3e2!3m5!1s0x3ba47b5db39684e3:0xd26dbd31650a225c!8m2!3d12.3230664!4d75.287539!16s%2Fg%2F11nnps8m98?entry=ttu&g_ep=EgoyMDI1MDkxNy4wIKXMDSoASAFQAw%3D%3D">Location</a>
                </li>
              </ul>
              <div className="">
              <button className="btn btn-outline-success mlog" >Login</button>

              </div>

            </div>
          </div>
        </nav>
        <div className="carosel">
          <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
            <div className="carousel-inner">
              <div className="carousel-item active">
                <img height={500} src={bg1} className="d-block w-100" alt="Canot load the image" />
              </div>
              <div className="carousel-item">
                <img height={500} src={bg2} className="d-block w-100 " alt="canot load the image" />
              </div>
              <div className="carousel-item">
                <img height={500} src={bg3} className="d-block w-100 " alt="cannot load the image" />
              </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
              <span className="carousel-control-prev-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
              <span className="carousel-control-next-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>


        </div>
        <div id='about' className="main_body text-light py-5 px-3">
          <h2 className='text-center my-3'>Crack PSC Exams with Expert Guidance</h2>
          <hr />
          At Catalyst, we believe that every student has the potential to achieve their dream career through the Public Service Commission (PSC) exams. Since our inception, we have been dedicated to providing quality coaching, expert guidance, and result-oriented training to aspirants across Kerala.

          With a team of experienced faculty members, innovative teaching methods, and comprehensive study materials, we ensure that our students are well-prepared for every stage of the examination. Our unique approach combines classroom sessions, online support, mock tests, and doubt-clearing discussions, giving students the confidence to face any challenge.

          Over the years, we have proudly guided hundreds of successful candidates who now serve in various government sectors. Our mission is not only to prepare students for exams but also to instill discipline, confidence, and a positive mindset that lasts a lifetime.

          <h1 className='mt-5 text-center'>Why Choose Us?</h1>
          <hr />
          <ul>
            <li>Expert and dedicated faculty</li>
            <li>Updated syllabus & structured study plans</li>
            <li>Online + Offline learning support</li>
            <li>Regular mock tests & performance analysis</li>
            <li>Personalized mentoring for every student</li>
          </ul>
          <hr />
          <h1>Get in Touch</h1>
          <hr />
          <ul>
            <li>☎️ Phone Number: 9847966732</li>
            <li className='whitespace-normal break-words'>📍 Address:Catalysing Your Future Catalyst,  Agri_Complex, Nileswar-Eleri_Main_Road, Bheemanady, 671314</li>
<li>✉️ Email:bheemanadycatalystpsc@gmail.com</li>
          </ul>
          <div className="row px-5 mt-5">
            <div className="col-lg-6">
              <h3>
                Expert Faculty
                <hr />
              </h3>
              <ul>
                <li>100+ Successful Candidates</li>
                <li>Online + Offline Classes</li>
                <li>Affordable Fees</li>
              </ul>
            </div>
            <div className="col-lg-6">
<iframe className='br ' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d974.4732581226685!2d75.28692991691253!3d12.322986092398622!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba47b5db39684e3%3A0xd26dbd31650a225c!2sCatalyst%20PSC%20Coaching%20Center!5e0!3m2!1sen!2sin!4v1758369059583!5m2!1sen!2sin" width="100%" height="450"  allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>            </div>
          </div>
          <p className='text-center mt-4'>“Join Kerala’s leading PSC coaching institute with proven results”</p>

        </div>
      </div>
      
    </>
  )
}

export default App
