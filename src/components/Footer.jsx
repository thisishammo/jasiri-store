import React from "react";
import { FaFacebook } from "react-icons/fa";
import { FaSquareInstagram } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";

function Footer() {
  const links = [
    {
        title: "Shop",
        link: ["New Arrivals", "Best Sellers", "Flash Sales", "Track Orders"],
    },
    {
        title: "About Us",
        link: ["Our Story", "Careers", "Sustainability", "Press"],
    },
    {
        title: "Customer Service",
        link: [
        "Contact Us",
        "shipping information",
        "Returns & Exchanges",
        "FAQs",
        ],
    },
    {
        title: "Legal",
        link: [
        "Privacy Policy",
        "Terms of Service",
        "Cookie Policy",
        "Accessibility",
        ],
    },
  ];

  return (
    <div className="py-8 bg-blue-950 text-white flex flex-col  gap-8 w-full">
        <div className="w-full flex items-center justify-around border-b border-gray-600 pb-8">
            <div className="w-1/5 text-center">
                <h1 className="text-2xl font-extrabold bg-linear-to-r from-[#00FF04] to-[#FFA60C] bg-clip-text text-transparent">
                    Jasiri Store
                </h1>
                <p className="mt-4">
                    Your one-stop shop for everything you need, all in one place. Fast
                    delivery, secure payments, and a shopping experience designed around
                    you.
                </p>
                <div className="flex items-center justify-evenly mt-6">
                    <div className="w-12 h-12  transparent hover:bg-gray-700  flex items-center justify-center rounded-full text-3xl transition-all duration-300">
                    <FaFacebook />
                    </div>
                    <div className="w-12 h-12 transparent hover:bg-gray-700  flex items-center justify-center rounded-full text-3xl transition-all duration-300">
                    <FaSquareInstagram />
                    </div>
                    <div className="w-12 h-12  transparent hover:bg-gray-700  flex items-center justify-center rounded-full text-3xl transition-all duration-300">
                    <FaXTwitter />
                    </div>
                </div>
            </div>
            <div className="w-4/5  mb-4 flex ">
                {links.map((section, index) => (
                    <div key={index} className=" w-full px-4">
                    <h2 className="text-xl font-bold mb-4">{section.title}</h2>
                    <ul>
                        {section.link.map((link, linkIndex) => (
                        <li
                            key={linkIndex}
                            className="mb-2 hover:text-green-400 cursor-pointer transition-colors duration-300 p-1 "
                        >
                            {link}
                        </li>
                        ))}
                    </ul>
                    </div>
                ))}
            </div>
            
        </div>
        <div className="text-center text-gray-400 flex flex-col gap-2 items-center">
                <p className="">
                    &copy; {new Date().getFullYear()} Jasiri Store. All rights reserved.
                </p>
                <p>Created with love ❤️❤️❤️ by maleki.254Coder</p>
            </div>
    </div>
  );
}

export default Footer;
