import React, { useEffect, useRef, useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import image1 from '../assets/images/download.jpg'
import bgImage from '../assets/images/bg.jpg'
import { FaLongArrowAltRight } from "react-icons/fa";
import { BsFillLightningChargeFill } from "react-icons/bs";
import { RiSecurePaymentFill } from "react-icons/ri";
import { VscWorkspaceTrusted } from "react-icons/vsc";
import { MdOutlineVerified } from "react-icons/md";
import '../index.css'
import image2 from '../assets/images/download (1).jpg'
import Footer from '../components/Footer.jsx';



function LandingPage() {

    const div1 = {
        icon : <BsFillLightningChargeFill />,
        title : 'Fast & Reliable Delivery',
        description : 'Get your orders delivered right to your doorstep.'
    }

    const div2 = {
        icon :<RiSecurePaymentFill />,
        title : 'Secure Payments',
        description : 'Pay confidently with M-Pesa, Card, or PayPal.'
    }

    const div3 = {
        icon : <VscWorkspaceTrusted />,
        title : 'Quality You Can Trust',
        description : 'Hand-selected products from verified suppliers.'
    }


    const categories = [
        'Electronics',
        'Fashion',
        'Home & Living',
        'Beauty & Personal Care',
        'Phones & Accessories',
        'Grocery & Household',
        'Gaming',
        'Sports & Fitness'
    ];

    const verifiedIcon = <MdOutlineVerified />;

    // small reusable hook to detect when an element enters the viewport
    function useInView(options = {}) {
        const ref = useRef(null);
        const [inView, setInView] = useState(false);

        useEffect(() => {
            const el = ref.current;
            if (!el) return;

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setInView(true);
                        if (options.once !== false) observer.disconnect();
                    }
                });
            }, { threshold: options.threshold ?? 0.15 });

            observer.observe(el);
            return () => observer.disconnect();
        }, [ref, options.threshold]);

        return [ref, inView];
    }

    // create refs for main sections we want to animate
    const [heroRef, heroInView] = useInView({ threshold: 0.2 });
    const [imageRef, imageInView] = useInView({ threshold: 0.2 });
    const [featuresRef, featuresInView] = useInView({ threshold: 0.15 });
    const [categoriesRef, categoriesInView] = useInView({ threshold: 0.15 });
    const [subscribeRef, subscribeInView] = useInView({ threshold: 0.15 });

  return (
    <div className='w-full h-screen flex flex-col'>
        <Navbar />

        {/* hero section */}

        <div className="flex w-full h-[90%]" style={{backgroundImage: `url(${bgImage})`, backgroundSize: 'cover',}}>
            <div ref={heroRef} className={`flex items-center justify-center flex-col w-1/2 h-full ${heroInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'} transition-all duration-700`}>
                <div className="w-full flex items-center justify-center">
                    <h1 className='text-5xl font-extrabold bg-linear-to-r from-[#00FF04] to-[#FFA60C] bg-clip-text text-transparent'>Shop Smarter. <br /> Live Better</h1>
                </div>

                <div className="h-1/5 text-lg text-gray-600 w-[80%] flex items-center justify-center ml-28 my-6 font-bold">
                    <p>
                        Discover unbeatable deals and exclusive offers at Jasiri Store. Your one-stop shop for everything you need, all in one place. Fast delivery, secure
                        payments, and a shopping experience 
                        designed around you.
                    </p>
                
                </div>
                <div className="w-full h-1/5 flex justify-center">
                    <button className='flex bg-[#00FF04] py-2 px-8 rounded-xl hover:bg-green-400 transition h-12 text-white gap-4'> Shop Now <FaLongArrowAltRight className='mt-1.5'/></button>
                </div>
            </div>
            <div ref={imageRef} className={`w-1/2 h-full flex items-center justify-center ${imageInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'} transition-all duration-700`}>
                <div className="w-[85%] h-[92%] bg-amber-50 mt-4">
                    <img className='w-full h-full rounded-tr-3xl rounded-bl-3xl' src={image1} alt="" />
                </div>
            </div>
        </div>

        {/* why customer choose us section */}


        <div ref={featuresRef} className={`w-full py-25 bg-gray-100 flex items-center justify-around ${featuresInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'} transition-all duration-700`}>
            <div className="w-1/4 h-1/3 flex flex-col items-center justify-center">
                
                    <div className="text-5xl text-green-500">{div1.icon}</div>
                    <h2 className="text-xl font-bold my-2">{div1.title}</h2>
                    <p className="text-gray-600">{div1.description}</p>
                
            </div>
            <div className="w-1/4 h-1/3 flex flex-col items-center justify-center">
                
                    <div className="text-5xl text-green-500">{div2.icon}</div>
                    <h2 className="text-xl font-bold my-2">{div2.title}</h2>
                    <p className="text-gray-600">{div2.description}</p>
                
            </div>
            <div className="w-1/4 h-1/3 flex flex-col items-center justify-center">
                
                    <div className="text-5xl text-green-500">{div3.icon}</div>
                    <h2 className="text-xl font-bold my-2">{div3.title}</h2>
                    <p className="text-gray-600">{div3.description}</p>
                
            </div>
            
        </div>

        {/* shop categorys section */}


        <div className="w-full" style={{backgroundImage :  `url(${bgImage})`, backgroundSize: 'cover'}}>
            <div className="w-full py-4  flex items-center justify-center font-extrabold text-3xl border-b border-gray-400">Shop by Category</div>
            <div ref={categoriesRef} className={`w-1/2 mx-auto ${categoriesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'} transition-all duration-700` }>
                {/* categories components */}
                <p className='flex flex-col w-3/4 py-2 bg-green-300 mt-6 mb-12'>
                    {categories.map((category, index) => (
                        <span
                            key={index}
                            className="mx-4 px-4 py-2 rounded-full hover:bg-green-950 hover:text-white cursor-pointer transition flex items-center gap-2"
                        >
                            <span className="text-red-500">{verifiedIcon}</span>
                            <span className="whitespace-nowrap">{category}</span>
                        </span>
                    ))}
                </p>
            </div>

        </div>

        {/* subscribe section */}

        <div ref={subscribeRef} className={`py-12 w-full  bg-gray-200 flex flex-col items-center justify-center gap-4 ${subscribeInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'} transition-all duration-700`}>
            
            <h2 className='font-bold text-3xl'>Newsletter Subscription</h2>
            
            
            <p>Subscribe to our newsletter to receive the latest updates and exclusive offers.</p>
            <div className="w-1/2 h-80 bg-white py-4" style={{backgroundImage :  `url(${image2})`, backgroundSize: 'cover'}} >
                <img src={image2} alt="debug-image2" className="w-full" />
            </div>
            <button className='py-2 px-4 text-lg text-white bg-orange-400 rounded-2xl hover:bg-orange-300 transition'>Subscribe</button>
            
            
        </div>

        <Footer />




    </div>
  )
}

export default LandingPage