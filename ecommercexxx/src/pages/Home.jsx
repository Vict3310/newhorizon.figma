import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, FreeMode, Mousewheel } from 'swiper/modules';
import { MdKeyboardArrowRight } from 'react-icons/md';
import { FaMobileAlt, FaLaptop, FaClock, FaCamera, FaHeadphones, FaGamepad } from 'react-icons/fa';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/free-mode';
import './Home.css';
import swiper1 from '../img/swiper1.jpg';
import swiper2 from '../img/swiper2.jpg';
import swiper3 from '../img/swiper3.jpg';
import swiper4 from '../img/swiper4.jpg';
import rectagle17 from '../img/Rectangle 17.svg'
import ProductCard from '../components/ProductCard';
import { MOCK_PRODUCTS } from '../products';
import frame from '../img/Frame 600.png';
import jbl from '../img/jbl1.png'
import ps5 from '../img/ps5.png'
import woman from '../img/woman.png'
import speaker from '../img/speaker.png'
import perfume from '../img/perfume.png'
import service1 from '../icons/Services.png'
import service2 from '../icons/Services1.png'
import service3 from '../icons/Services2.png'
import Footer from '../components/Footer';

const Home = ({onAddToCart}) => {
  
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 23,
    minutes: 19,
    seconds: 56
  });
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <div className='top'>
        <div className='navigation desktop-nav'>
          <ul>
            <li>
              <Link to="/#" className="nav-link">Woman's Fashion <MdKeyboardArrowRight /></Link>
            </li>
            <li>
              <Link to="/#" className="nav-link">Mens's Fashion <MdKeyboardArrowRight /></Link>
            </li>
            <li>
              <Link to="/#" className="nav-link">Electronics <MdKeyboardArrowRight /></Link>
            </li>
            <li>
              <Link to="/#" className="nav-link">Home & Lifestyle <MdKeyboardArrowRight /></Link>
            </li>
            <li>
              <Link to="/#" className="nav-link">Medicine <MdKeyboardArrowRight /></Link>
            </li>
            <li>
              <Link to="/#" className="nav-link">Sports & Outdoor <MdKeyboardArrowRight /></Link>
            </li>
            <li>
              <Link to="/#" className="nav-link">Baby's & Toys <MdKeyboardArrowRight /></Link>
            </li>
            <li>
              <Link to="/#" className="nav-link">Groceries & Pets <MdKeyboardArrowRight /></Link>
            </li>
            <li>
              <Link to="/#" className="nav-link">Health & Beauty <MdKeyboardArrowRight /></Link>
            </li>
          </ul>
        </div>
        
        <div className={`mobile-nav ${isCategoryOpen ? 'active' : ''}`}>
          <button className='category-dropdown-btn' onClick={() => setIsCategoryOpen(!isCategoryOpen)}>
            Categories <MdKeyboardArrowRight className={`chevron-icon ${isCategoryOpen ? 'open' : ''}`} />
          </button>
          <ul className={`category-dropdown-list ${isCategoryOpen ? 'show' : ''}`}>
            <li><Link to="/#" className="nav-link">Woman's Fashion</Link></li>
            <li><Link to="/#" className="nav-link">Men's Fashion</Link></li>
            <li><Link to="/#" className="nav-link">Electronics</Link></li>
            <li><Link to="/#" className="nav-link">Home & Lifestyle</Link></li>
            <li><Link to="/#" className="nav-link">Medicine</Link></li>
            <li><Link to="/#" className="nav-link">Sports & Outdoor</Link></li>
            <li><Link to="/#" className="nav-link">Baby's & Toys</Link></li>
            <li><Link to="/#" className="nav-link">Groceries & Pets</Link></li>
            <li><Link to="/#" className="nav-link">Health & Beauty</Link></li>
          </ul>
        </div>
        
        <div className='swiper' id='swip'>
          <Swiper
            className="main-swiper"
            modules={[Navigation, Pagination, Autoplay]}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            loop={true}
            effect="fade"
            fadeEffect={{ crossFade: true }}
          >
            <SwiperSlide>
              <img src={swiper1} alt="Slide 1" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </SwiperSlide>
            <SwiperSlide>
              <img src={swiper2} alt="Slide 2" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </SwiperSlide>
            <SwiperSlide>
              <img src={swiper3} alt="Slide 3" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </SwiperSlide>
            <SwiperSlide>
              <img src={swiper4} alt="Slide 4" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
      
      <div className='today'>
        <div className='flash_sale'>
          <div className='flhead'>
            <img src={rectagle17} alt="" />
            <h1>Today's</h1>
          </div>
          <div className='flbody'>
            <h1>Flash Sale</h1>
            <div className='countdown'>
              <div className='time-unit'>
                <span className='label'>Days</span>
                <span className='value'>{String(timeLeft.days).padStart(2, '0')}</span>
              </div>
              <span className='colon'>:</span>
              <div className='time-unit'>
                <span className='label'>Hours</span>
                <span className='value'>{String(timeLeft.hours).padStart(2, '0')}</span>
              </div>
              <span className='colon'>:</span>
              <div className='time-unit'>
                <span className='label'>Minutes</span>
                <span className='value'>{String(timeLeft.minutes).padStart(2, '0')}</span>
              </div>
              <span className='colon'>:</span>
              <div className='time-unit'>
                <span className='label'>Seconds</span>
                <span className='value'>{String(timeLeft.seconds).padStart(2, '0')}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className='productm'>
          <Swiper
            modules={[FreeMode, Mousewheel]}
            slidesPerView={2}
            breakpoints={{
              480: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4},
            }}
            spaceBetween={0}
            freeMode={true}
            mousewheel={true}
            grabCursor={true}
            resistance={true} 
            resistanceRatio={0.5}
            className="products-swiper"
          >
            {MOCK_PRODUCTS.map((item) => (
              <SwiperSlide key={item.id} className='swiper'>
                <ProductCard product={item} onAddToCart={onAddToCart}/>
              </SwiperSlide>
            ))}
          </Swiper>
          <button className='viewall'>View All Products</button>
        </div>

        <div className='category'>
          <div className='cathead'>
            <img src={rectagle17} alt="" />
            <h1>Category</h1>
          </div>
          <p>Browse by Category</p>
          <div className='Catbody'>
            <div className='Catmenu'>
              <div className='cat-item'>
                <FaMobileAlt className='cat-icon' />
                <span>Phone</span>
              </div>
              <div className='cat-item'>
                <FaLaptop className='cat-icon' />
                <span>Computer</span>
              </div>
              <div className='cat-item'>
                <FaClock className='cat-icon' />
                <span>Smartwatch</span>
              </div>
              <div className='cat-item'>
                <FaCamera className='cat-icon' />
                <span>Camera</span>
              </div>
              <div className='cat-item'>
                <FaHeadphones className='cat-icon' />
                <span>Headphones</span>
              </div>
              <div className='cat-item'>
                <FaGamepad className='cat-icon' />
                <span>Gaming</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className='category'>
          <div className='cathead'>
            <img src={rectagle17} alt="" />
            <h1>This Month</h1>
          </div>
          <div className='catheadd'>
            <p>Best Selling Products</p>
            <button className='viewall'>View All Products</button>
          </div>
          
          <div className='productm'>
            <Swiper
              modules={[FreeMode, Mousewheel]}
              slidesPerView={2}
              breakpoints={{
                480: { slidesPerView: 2 },
                768: { slidesPerView: 3 },
                1024: { slidesPerView: 4 }
              }}
              spaceBetween={0}
              freeMode={true}
              mousewheel={true}
              grabCursor={true}
              resistance={true}
              resistanceRatio={0.5}
              className="products-swiper"
            >
              {MOCK_PRODUCTS.slice(0,4).map((item) => (
                <SwiperSlide key={item.id}>
                  <ProductCard product={item} onAddToCart={onAddToCart} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <div className='Catbestproduct' style={{ backgroundImage: `url(${frame})` }}>
            <div className='content'>
              <p>category</p>
              <h1>Enhance Your Music Experience</h1>
              <div className='countdown'>
                <div className='time-unit'>
                  <span className='label'>Days</span>
                  <span className='value'>{String(timeLeft.days).padStart(2, '0')}</span>
                </div>
                <span className='colon'>:</span>
                <div className='time-unit'>
                  <span className='label'>Hours</span>
                  <span className='value'>{String(timeLeft.hours).padStart(2, '0')}</span>
                </div>
                <span className='colon'>:</span>
                <div className='time-unit'>
                  <span className='label'>Minutes</span>
                  <span className='value'>{String(timeLeft.minutes).padStart(2, '0')}</span>
                </div>
                <span className='colon'>:</span>
                <div className='time-unit'>
                  <span className='label'>Seconds</span>
                  <span className='value'>{String(timeLeft.seconds).padStart(2, '0')}</span>
                </div>
              </div>
              <button>Buy Now</button>
            </div>
            <div className='image'>
              <img src={jbl} alt="" className='jbl'/>
            </div>
          </div>
        </div>

        <div className='ourproduct'>
          <div className='ophead'>
            <img src={rectagle17} alt="" />
            <h1>Our Product</h1>
          </div>
          <div className='opheadd'>
            <p>Explore Our Products</p>
          </div>
          <div className='productm our-products-grid'>
            {MOCK_PRODUCTS.map((item, index) => (
              <ProductCard key={index} product={item} onAddToCart={onAddToCart} />
            ))}
          </div>
          <button className='viewall'>View All Products</button>
        </div>

        <div className='featured'>
          <div className='fehead'>
            <img src={rectagle17} alt="" />
            <h1>Fetured</h1>
          </div>
          <div className='feheadd'>
            <p className="new-arival-title">New Arival</p>
          </div>
        </div>
        
        <div className='newarival'>
          <div className='naleft'>
            <img src={ps5} alt="" className='ps55'/>
            <div className='nacontent'>
              <h2>Playstation 5</h2>
              <p>Balck and Whiteversion of the Ps5 coming out on sale</p>
              <span>Shop Now</span>
            </div>
          </div>
          <div className='naright'>
            <div className='row'>
              <div className='cols'>
                <div className='nrcontent'>
                  <h2>Women's Collection</h2>
                  <p>Featured womancollection that gives you another vibe.</p>
                  <span>Show Now</span>
                </div>
              </div>
              <div className='cols'>
                <img src={woman} alt="" className='woman' />
              </div>
            </div>
            <div className='row'>
              <div className='col'>
                <img src={speaker} alt="" />
                <div className='nrcontent'>
                  <h2>Speakers</h2>
                  <p>Amazon wireless speakers</p>
                  <span>Show Now</span>
                </div>
              </div>
              <div className='col'>
                <img src={perfume} alt="" />
                <div className='nrcontent'>
                  <h2>Perfume</h2>
                  <p>GUCCI INTENSE OUD EDP</p>
                  <span>Show Now</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className='service'>
          <div className='row'>
            <div className='col'>
              <img src={service1} alt="" />
              <h2>MONEY BANK GUARANTEED</h2>
              <p>We return money back within 30days</p>
            </div>
            <div className='col'>
              <img src={service2} alt="" />
              <h2>24/7 CUSTOMER SERVICE</h2>
              <p>Friendly 24/7cutomer support</p>
            </div>
            <div className='col'>
              <img src={service3} alt="" />
              <h2>FAST & FREE DELIVERY</h2>
              <p>Free shipping on all orders over $99</p>
            </div>
          </div>
        </div>
        
        <div className='footer' style={{marginTop: '4rem'}}>
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default Home;
