import React from 'react'

export default function Contact() {
  return (
    <>
      <section className="contact min-h-screen flex justify-center items-center">
        <div className="container mx-auto px-5">
          <h2 className="uppercase font-bold text-4xl md:text-5xl tracking-wide mb-6 text-center">
            contact section
          </h2>
          <div className="flex items-center justify-center text-center gap-4 mb-6">
            <span className="block w-24 h-1 bg-black"></span>
            <i class="fa-solid fa-star text-xl"></i>
            <span className="block w-24 h-1 bg-black"></span>
          </div>
          <div className="max-w-2x1 mx-auto"></div>
          <form className="max-w-3xl mx-auto">
            <div className="mb-4">
              <input
                type="text"
                className="w-full px-4 py-2 border rounded-lg"
                placeholder="userName"
              />
            </div>
            <div className="mb-4">
              <input
                type="email"
                className="w-full px-4 py-2 border rounded-lg "
                placeholder="userEmail"
              />
            </div>
            <div className="mb-4">
              <input
                type="number"
                className="w-full px-4 py-2 border rounded-lg "
                placeholder="userAge"
              />
            </div>
            <div className="mb-4">
              <input
                type="password"
                className="w-full px-4 py-2 border rounded-lg  "
                placeholder="userPassword"
              />
            </div>
            <button
              type="submit"
              className=" text-white px-6 py-2 rounded-lg transition duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </>
  );

}
