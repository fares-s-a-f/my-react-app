import React from "react";

export default function Footer() {
  return (
    <>
      <footer>
        <div className="container mx-auto px-5 py-14 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="content text-center">
            <h3 className="uppercase font-bold py-2 text-2xl">LOCATION</h3>
            <p>2215 John Daniel Drive</p>
            <p>Clark, MO 65243</p>
          </div>
          <div className="card text-center">
            <h3 className="uppercase font-bold text-2xl">AROUND THE WEB</h3>
            <div className="flex justify-center md:justify-center gap-4 mt-4 ">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-green-700 transition duration-300">
                <i className="fa-brands fa-facebook-f"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-green-700 transition duration-300">
                <i className="fa-brands fa-twitter"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-green-700 transition duration-300">
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-green-700 transition duration-300">
                <i className="fa-brands fa-dribbble"></i>
              </a>
            </div>
          </div>
          <div className="info text-center">
            <h3 className="uppercase font-bold text-2xl">ABOUT FREELANCER</h3>
            <p className="mt-4">
              Freelance is a free to use, MIT licensed Bootstrap theme created by Start Bootstrap.
            </p>
          </div>
        </div>
        <div className="bg-gray-900 text-center py-6">
          <p>Copyright © Your Website 2024</p>
        </div>
      </footer>
    </>
  );
}
