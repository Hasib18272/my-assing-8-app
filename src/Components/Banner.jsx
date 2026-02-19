import React from "react";

const Banner = () => {
  return (
    <section className="bg-base-100 pt-20">
      <div className="container mx-auto px-4 text-center">

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
          We Build <br />
          <span className="bg-linear-to-r from-[#7B4CF2] to-[#9B5CF6] bg-clip-text text-transparent  ">Productive</span> Apps
        </h1>

        {/* Description */}
        <p className="mt-6 max-w-2xl mx-auto text-gray-500 text-sm md:text-base">
          At HERO.IO, we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting.
          <br />
          Our goal is to turn your ideas into digital experiences that truly
          make an impact.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex justify-center gap-4">
          <a
            href="https://play.google.com/store"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline btn-sm md:btn-md"
          >
            <img
              src="google.png"
              alt="Google Play"
              className="h-5"
            />
            <span>Google Play</span>
          </a>

          <a
            href="https://www.apple.com/app-store/"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline btn-sm md:btn-md"
          >
            <img
              src="app.jpg"
              alt="App Store"
              className="h-5"
            />
            <span>App Store</span>
          </a>
        </div>

        {/* Phone mockup */}
        <div className="mt-16 flex justify-center relative">
          <img
            src="hero.png"
            alt="App Preview"
            className="w-80 md:w-96 lg:w-105 relative z-10"
          />
        </div>

      </div>

      {/* ===== Stats Section (Purple) ===== */}
      <div className="mt-0 bg-linear-to-r from-[#7B4CF2] to-[#9B5CF6] text-white">
        <div className="container mx-auto px-6 py-14">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
            Trusted By Millions, Built For You
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            {/* Downloads */}
            <div>
              <p className="text-sm opacity-80">Total Downloads</p>
              <h3 className="text-4xl font-bold mt-2">29.6M</h3>
              <p className="text-xs opacity-70 mt-1">
                21% More Than Last Month
              </p>
            </div>

            {/* Reviews */}
            <div>
              <p className="text-sm opacity-80">Total Reviews</p>
              <h3 className="text-4xl font-bold mt-2">906K</h3>
              <p className="text-xs opacity-70 mt-1">
                46% More Than Last Month
              </p>
            </div>

            {/* Apps */}
            <div>
              <p className="text-sm opacity-80">Active Apps</p>
              <h3 className="text-4xl font-bold mt-2">132+</h3>
              <p className="text-xs opacity-70 mt-1">
                31 More Will Launch
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
