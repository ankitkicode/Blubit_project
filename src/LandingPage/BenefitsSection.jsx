import React from "react";

const BenefitsSection = () => {
  const benefits = [
    { number: "01", title: "Life Time Mentorship" },
    { number: "02", title: "Lifelong Support" },
    { number: "03", title: "Rejoining Us" },
    { number: "04", title: "Trade With Us" },
  ];

  return (
    <section className="w-full bg-black text-white py-16 px-6 md:px-20 flex flex-col items-center">
      {/* Heading */}
      <div className="flex flex-col md:flex-row md:items-end gap-2 mb-12 w-full max-w-7xl">
        <h2 className="text-[70px] leading-none font-extrabold tracking-tight text-gray-100">
          BENE<span className="text-gray-400">F</span>
          <br />ITS
        </h2>
        <div className="md:ml-5">
          <p className="text-[16px] md:text-[18px] font-semibold uppercase tracking-wider text-gray-400">
            Of Joining
          </p>
        </div>
      </div>

      {/* Cards */}
      <div className="w-full max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {benefits.map((item, index) => (
          <div
            key={index}
            className={`bg-[#171717] rounded-[18px] h-[280px] flex flex-col justify-end p-8 relative border border-[#1f1f1f] transition-transform duration-300 ${
              index === 2 ? "lg:-mt-10" : "" // 👈 lift the 3rd card slightly upward
            }`}
          >
            <span className="absolute top-6 right-6 text-[32px] font-extrabold text-[#2c2c2c]">
              {item.number}
            </span>
            <h3 className="text-[20px] font-semibold leading-snug text-white tracking-tight">
              {item.title}
            </h3>
          </div>
        ))}
      </div>

      {/* Circle Button */}
      <div className="mb-12">
        <button className="w-[130px] h-[130px] rounded-full border border-gray-400 flex flex-col items-center justify-center text-[14px] font-semibold tracking-wide hover:bg-white hover:text-black transition">
          LET’S
          <br />
          START
        </button>
      </div>

      {/* Paragraph */}
      <div className="max-w-3xl text-center text-gray-400 text-[14px] md:text-[15px] leading-relaxed">
        Bellentesque in tempus sem consectetur venenatis urna morbi vitae
        volutpat metus rahule integer finibus risus mi sed gravida nisi lobortis
        at proin lacinia ex nec enim bibendum nec interdum arcu pellentesque
        purus ligula ommodo id erat eu mollis.
      </div>
    </section>
  );
};

export default BenefitsSection;
