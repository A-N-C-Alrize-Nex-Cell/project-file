import React, { useState, useMemo } from 'react';

const allImages = [
  { id: 1, src: 'https://res.cloudinary.com/dazuynz1x/image/upload/v1754401229/img1_zkic8z.jpg', category: 'content', aspect: 'square' },
  { id: 2, src: 'https://res.cloudinary.com/dazuynz1x/image/upload/v1754401234/web_show_1_vexh0f.png', category: 'web-reach', aspect: 'landscape' },
  { id: 3, src: 'https://res.cloudinary.com/dazuynz1x/image/upload/v1754401230/img3_adst86.jpg', category: 'content', aspect: 'landscape' },
  { id: 4, src: 'https://res.cloudinary.com/dazuynz1x/image/upload/v1754401230/web_show_2_xjn8bp.png', category: 'web-reach', aspect: 'landscape' },
  { id: 5, src: 'https://res.cloudinary.com/dazuynz1x/image/upload/v1754401233/img5_vpoayo.jpg', category: 'content', aspect: 'square' },
  { id: 6, src: 'https://res.cloudinary.com/dazuynz1x/image/upload/v1754401233/web_show_3_xczlvj.png', category: 'web-reach', aspect: 'landscape' },
  { id: 7, src: 'https://res.cloudinary.com/dazuynz1x/image/upload/v1754401685/img7_gnuqbz.jpg', category: 'content', aspect: 'square' },
  { id: 8, src: 'https://res.cloudinary.com/dazuynz1x/image/upload/v1754401233/img8_jl1enh.jpg', category: 'content', aspect: 'landscape' },
  { id: 9, src: 'https://res.cloudinary.com/dazuynz1x/image/upload/v1754401231/web_show_4_qm47ko.png', category: 'web-reach', aspect: 'square' },
  { id: 10, src: 'https://res.cloudinary.com/dazuynz1x/image/upload/v1754401232/web_show_5_szylo4.png', category: 'web-reach', aspect: 'landscape' },
];

// Shuffle helper
const shuffleArray = (arr) => {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

function Showcase() {
  const [filter, setFilter] = useState('all');
  const [refresh, setRefresh] = useState(0); // trigger shuffle rerender

  const filteredImages = useMemo(() => {
    const images = filter === 'all' ? shuffleArray(allImages) : allImages.filter(img => img.category === filter);
    return images;
  }, [filter, refresh]);

  const column1Images = filteredImages.filter((_, i) => i % 2 === 0);
  const column2Images = filteredImages.filter((_, i) => i % 2 !== 0);

  return (
    <div className="bg-black min-h-screen text-white px-4 py-6">
      {/* Title */}
      <div className="text-center mb-8">
        <p className="font-bold text-3xl sm:text-5xl">
          Driven Project<br />Showcase
        </p>
        <div className="flex justify-center my-5">
          <img src="https://res.cloudinary.com/dazuynz1x/image/upload/v1754401234/mobile2_rwukxi.jpg" alt="Mobile" className="w-[200px] sm:w-[300px] rounded-xl" />
        </div>
      </div>

      {/* Marquee */}
      <div className="overflow-hidden mb-10">
        <div className="flex w-max animate-marquee">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-12 text-xl font-bold text-white whitespace-nowrap px-4">
              {Array(6).fill("OUR WORK ↗️").map((text, idx) => (
                <span key={idx}>{text}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center my-10">
        <a
          href="https://alrizenexcell.com"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 text-sm sm:text-base font-medium text-white bg-black rounded-full hover:bg-red-600 underline transition-colors duration-300"
        >
          Experience Elegance at our Site
        </a>
      </div>



      {/* Filter Buttons */}
      <div className="flex justify-center gap-3 flex-wrap mb-8">
        {['all', 'content', 'web-reach'].map(cat => (
          <button
            key={cat}
            onClick={() => {
              setFilter(cat);
              if (cat === 'all') setRefresh(prev => prev + 1); // shuffle trigger
            }}
            className={`px-5 py-1.5 text-sm rounded-full font-semibold border transition ${filter === cat
                ? 'bg-white text-black'
                : 'border-gray-700 text-white hover:bg-gray-800'
              }`}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Gallery */}
      <section className="px-4 md:px-10 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 gap-6">
            {/* Column 1 */}
            <div className="flex flex-col gap-6">
              {column1Images.map((img) => (
                <div
                  key={img.id}
                  className={`overflow-hidden rounded-xl shadow-lg ${img.aspect === 'square'
                      ? 'aspect-square max-h-[500px]'
                      : 'aspect-[4/3]'
                    }`}
                >
                  <img
                    src={img.src}
                    alt={`Gallery Image ${img.id}`}
                    className="object-cover w-full transition-transform duration-300 hover:scale-105"
                  />
                </div>
              ))}
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-6 mt-5 md:mt-20">
              {column2Images.map((img) => (
                <div
                  key={img.id}
                  className={`overflow-hidden rounded-xl shadow-lg ${img.aspect === 'square'
                      ? 'aspect-square max-h-[500px]'
                      : 'aspect-[4/3]'
                    }`}
                >
                  <img
                    src={img.src}
                    alt={`Gallery Image ${img.id}`}
                    className="object-cover w-full transition-transform duration-300 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Showcase;
