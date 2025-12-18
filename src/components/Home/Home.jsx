import React from 'react'
import avataaars from '../../assets/avataaars.svg'
export default function Home() {
  return (
    <>
      <main className="min-h-screen flex justify-center items-center">
        <div className="container mx-auto px-5 py-20">
          <div className="row">
            <div className="text-center">
              <div className="img w-1/5 mb-4 mx-auto">
                <img src={avataaars} className="w-full" alt="." />
              </div>
              <div className="max-w-4xl mx-auto text-center px-4">
                <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-wide mb-6">
                  START FRAMEWORK
                </h2>
                <div className="flex items-center justify-center gap-4 mb-6">
                  <span className="block w-24 h-1 bg-white"></span>
                  <i class="fa-solid fa-star text-xl"></i>
                  <span className="block w-24 h-1 bg-white"></span>
                </div>
                <p className="text-lg md:text-xl">
                  Graphic Artist - Web Designer - Illustrator
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
