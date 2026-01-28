import React from "react";
import {  Search, Mic,BookOpen,Truck,CreditCard,RotateCcw,Headset,} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen font-sans bg-gray-50">
      <nav className="absolute top-0 w-full z-20 flex justify-between items-center px-6 md:px-12 py-4 bg-black/60 text-white backdrop-blur-[2px]">
        <div className="flex items-center gap-2 text-xl font-bold cursor-pointer">
          <BookOpen className="w-6 h-6" />
          <span>Bookshop</span>
        </div>

        <ul className="hidden md:flex gap-8 text-sm font-medium">
          <li>
            <a
              href="#"
              className="hover:text-pink-400 transition font-semibold text-white"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#"
              className="hover:text-pink-400 transition text-gray-200"
            >
              Books
            </a>
          </li>
          <li>
            <a
              href="#"
              className="hover:text-pink-400 transition text-gray-200"
            >
              About us
            </a>
          </li>
        </ul>

        <div className="flex gap-3">
          <button
            onClick={() => {
              navigate("/Login");
            }}
            className="bg-[#d63384] hover:bg-pink-700 text-white px-5 py-2 rounded-md text-sm font-medium transition"
          >
            Log in
          </button>
          <button
            onClick={() => {
              navigate("/Signup");
            }}
            className="bg-white hover:bg-gray-100 text-gray-900 px-5 py-2 rounded-md text-sm font-medium transition"
          >
            Sign Up
          </button>
        </div>
      </nav>

      <div className=" nav relative h-[85vh] w-full bg-cover bg-center flex justify-center items-center">
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 w-full max-w-2xl px-4">
          <div className="bg-white rounded-full flex items-center p-1.5 shadow-2xl">
            <input
              type="text"
              placeholder="Search"
              className="flex-1 px-6 py-3 text-gray-700 outline-none rounded-l-full placeholder-gray-400"
            />

            <div className="px-3 cursor-pointer">
              <Mic className="w-5 h-5 text-gray-400 hover:text-gray-600" />
            </div>

            <button className="bg-[#d63384] hover:bg-pink-700 text-white p-3 rounded-full transition shadow-md">
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <section className="py-10 px-6 md:px-12 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <FeatureItem
            icon={<Truck className="w-8 h-8 text-gray-500" />}
            title="Reliable Shipping"
            desc="Lorem ipsum dolor sit amet consectetur."
          />

          <FeatureItem
            icon={<CreditCard className="w-8 h-8 text-gray-500" />}
            title="Secure Payment"
            desc="Lorem ipsum dolor sit amet consectetur."
          />

          <FeatureItem
            icon={<RotateCcw className="w-8 h-8 text-gray-500" />}
            title="Easy Returns"
            desc="Lorem ipsum dolor sit amet consectetur."
          />

          <FeatureItem
            icon={<Headset className="w-8 h-8 text-gray-500" />}
            title="24/7 Customer Support"
            desc="Lorem ipsum dolor sit amet consectetur."
          />
        </div>
      </section>
      <div>
        <Footer />
      </div>
    </div>
  );
};

const FeatureItem = ({ icon, title, desc }) => (
  <div className="flex flex-col items-center text-center gap-3 group cursor-default">
    <div className="p-3 rounded-full bg-gray-50 group-hover:bg-pink-50 transition duration-300">
      {React.cloneElement(icon, {
        className:
          "w-8 h-8 text-gray-500 group-hover:text-[#d63384] transition",
      })}
    </div>
    <h4 className="font-semibold text-gray-800">{title}</h4>
    <p className="text-xs text-gray-500 leading-relaxed max-w-[180px]">
      {desc}
    </p>
  </div>
);

export default Home;
