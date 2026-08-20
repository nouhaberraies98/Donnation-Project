import React from 'react';

const VideoBanner = () => {
  return (
    <div className='bg-yellow-400'>
      <div className="container py-8 md:py-16">
        <div className="grid grid-cols-1 items-center md:grid-cols-2 gap-4 md:gap-8">
          
          {/* Video Section */}
          <div>
            <iframe
              src="https://www.youtube.com/embed/z2qe7xM9AA4"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="aspect-video w-full"
            ></iframe>
          </div>

          {/* Text Section */}
          <div className='space-y-4 text-center md:text-left
          text-white '>
            <h1 className="text-4xl font-bold mb-4">Watch our video</h1>
            <p className="mb-6">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Fuga nesciunt labore vitae officiis id, possimus beatae
              ducimus quidem molestiae eveniet asperiores ab placeat
              alias consectetur incidunt veritatis, totam veniam. Natus.
            </p>
            <button className="btn-primary bg-white text-black">
              Get Started
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default VideoBanner;
