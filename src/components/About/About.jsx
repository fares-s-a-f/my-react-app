import React from "react";

export default function About() {
  return (
    <>
      <section className="about min-h-screen flex justify-center items-center">
        <div className="container mx-auto px-5 py-20">
          <h2 className="uppercase font-bold text-4xl md:text-5xl tracking-wide mb-6 text-center">
            about component
          </h2>
          <div className="flex items-center justify-center text-center gap-4 mb-6">
            <span className="block w-24 h-1 bg-white"></span>
            <i class="fa-solid fa-star text-xl"></i>
            <span className="block w-24 h-1 bg-white"></span>
          </div>
          <div className="contact flex flex-col md:flex-row gap-8 md:gap-16 justify-center items-center mx-7 mt-8">
            <div>
              <p className="text-base md:text-base mt-4">
                Freelancer is a free bootstrap theme created by Route. The
                download includes the complete source files including HTML, CSS,
                and JavaScript as well as optional SASS stylesheets for easy
                customization.
              </p>
            </div>
            <div>
              <p className="text-base md:text-base mt-4">
                Freelancer is a free bootstrap theme created by Route. The
                download includes the complete source files including HTML, CSS,
                and JavaScript as well as optional SASS stylesheets for easy
                customization.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
