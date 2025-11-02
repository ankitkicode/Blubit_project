import React from "react";
import VaultImg from "../assets/vault-coins.png"; // replace with your 3D vault image path
import { FaWallet } from "react-icons/fa";
import { HiOutlineGlobeAlt } from "react-icons/hi";

const BlubitTrade = () => {
  return (
    <section className="relative bg-black text-white py-20 px-6 flex items-center justify-center overflow-hidden">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
            <span className="inline-block border-l-4 border-[#FFB700] pl-4">
              What Does Blubit Trade?
            </span>
          </h2>

          <p className="text-gray-300 leading-relaxed mb-6">
            Blubit offers a range of advanced trading bots designed for various markets to help traders 
            maximize efficiency and returns. The Forex Trading Bot enables users to trade major forex 
            pairs such as GBP/USD, EUR/USD, and USD/JPY around the clock, leveraging high liquidity 
            for quick scalping strategies.
          </p>

          <p className="text-gray-300 leading-relaxed mb-6">
            The Crypto Trading Bot operates in the trillion-dollar digital asset market, executing trades 
            24/7 and supporting multiple strategies like scalping and intraday trading. For commodities, 
            the Commodity Trading Bot allows users to trade hard and soft commodities — including metals, 
            energy, and agriculture — across global markets.
          </p>

          <p className="text-gray-300 leading-relaxed mb-10">
            Blubit’s Indices Trading Bot provides access to leading global indices like the S&amp;P, 
            offering broad market exposure. Additionally, the Stock Trading Bot enables trading of 
            individual stocks from top exchanges such as the NYSE, NASDAQ, and London Stock Exchange, 
            ensuring users can diversify across multiple financial instruments with ease.
          </p>

          {/* TWO FEATURE CARDS */}
          <div className="space-y-5">
            <div className="flex items-start gap-4 bg-gradient-to-r from-[#1A1A1A] to-transparent border border-[#FFB700]/40 rounded-2xl p-5 relative">
              <div className="flex items-center justify-center bg-[#0F0F0F] border border-[#FFB700]/60 rounded-xl p-3 shadow-[0_0_20px_rgba(255,183,0,0.3)]">
                <FaWallet className="text-[#00E5FF] text-2xl" />
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-1">Connect Your Wallet</h4>
                <p className="text-gray-400 text-sm max-w-md">
                  Securely connect your wallet to access trading bots and 
                  decentralized investment opportunities instantly.
                </p>
              </div>
              <div className="absolute bottom-0 left-6 h-[2px] w-24 bg-gradient-to-r from-[#FFB700] to-transparent rounded-full"></div>
            </div>

            <div className="flex items-start gap-4 bg-gradient-to-r from-[#1A1A1A] to-transparent border border-[#FFB700]/40 rounded-2xl p-5 relative">
              <div className="flex items-center justify-center bg-[#0F0F0F] border border-[#FFB700]/60 rounded-xl p-3 shadow-[0_0_20px_rgba(255,183,0,0.3)]">
                <HiOutlineGlobeAlt className="text-[#00E5FF] text-2xl" />
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-1">Explore Decentralized Apps</h4>
                <p className="text-gray-400 text-sm max-w-md">
                  Access decentralized apps and manage your automated trading 
                  strategies directly from your Blubit dashboard.
                </p>
              </div>
              <div className="absolute bottom-0 left-6 h-[2px] w-24 bg-gradient-to-r from-[#FFB700] to-transparent rounded-full"></div>
            </div>
          </div>

          {/* CTA BUTTON */}
          <div className="mt-10">
            <button className="bg-gradient-to-r from-[#1A1A1A] to-[#2B2B2B] border border-[#FFB700]/70 rounded-full px-10 py-4 text-lg font-semibold shadow-[0_0_25px_rgba(255,183,0,0.3)] hover:brightness-110 transition-all">
              <span className="text-white">Start Trading Now</span>
              <p className="text-xs text-gray-400 mt-1">Open Account Just 100$</p>
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center lg:justify-end relative">
          <img
            src={VaultImg}
            alt="Blubit Vault Coins"
            className="w-[85%] lg:w-[90%] animate-[float_6s_ease-in-out_infinite] drop-shadow-[0_0_50px_rgba(255,183,0,0.3)]"
          />
        </div>
      </div>
    </section>
  );
};

export default BlubitTrade;
