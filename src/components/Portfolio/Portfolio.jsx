import React from "react";
import img1 from "../../assets/port1.png";
import img2 from "../../assets/port2.png";
import img3 from "../../assets/port3.png";
import { useState, useEffect } from "react";
export default function Portfolio() {
  let images = [
    { id: 1, src: img1, alt: "image1" },
    { id: 2, src: img2, alt: "image2" },
    { id: 3, src: img3, alt: "image3" },
    { id: 4, src: img1, alt: "image1" },
    { id: 5, src: img2, alt: "image2" },
    { id: 6, src: img3, alt: "image3" },
  ];
  const [selectedItem, setSelectedItem] = useState(null);
  useEffect(() => {
    if (!selectedItem) return;

    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setSelectedItem(null);
      }
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [selectedItem]);
  return (
    <>
      <section className="portfolio min-h-screen flex justify-center items-center">
      <div className="container mx-auto px-5 py-30">
        <h2 className="uppercase font-bold text-4xl md:text-5xl tracking-wide mb-6 text-center">
          portfolio component
        </h2>
        <div className="flex items-center justify-center text-center gap-4 mb-6">
          <span className="block w-24 h-1 bg-black"></span>
          <i className="fa-solid fa-star text-xl"></i>
          <span className="block w-24 h-1 bg-black"></span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-8">
          {images.map((image) => (
            <div
              key={image.id}
              className="portfolio-item relative cursor-pointer"
              onClick={() => setSelectedItem(image)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-auto rounded-lg shadow-lg"
              />
              <div className="overlay absolute inset-0 bg-blue-950 bg-opacity-30 opacity-0 hover:opacity-80 transition duration-300 rounded-lg flex items-center justify-center">
                <i className="fa-solid fa-plus text-white text-5xl"></i>
              </div>
            </div>
          ))}
        </div>
      </div>
      {selectedItem && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50"
          onClick={() => setSelectedItem(null)}
        >
          <div className="bg-white p-4 rounded-lg max-w-full max-h-full">
            <img
              src={selectedItem.src}
              alt={selectedItem.alt}
              className="max-w-90 max-h-90"
            />
          </div>
        </div>
      )}
      </section>
    </>
  );
}
