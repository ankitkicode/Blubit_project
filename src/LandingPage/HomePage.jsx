import React from 'react';
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import ServicesSection from "./ServicesSection";
import BenefitsSection from "./BenefitsSection";
import RobotSection from "./RobotSection";
import AITradersFeatures from "./AITradersFeatures";
import BlubitSubscription from "./BlubitSubscription";
import ConnectWallet from "./ConnectWallet";
import BlubitWorkflow from "./BlubitWorkflow";
import AIFaqSection from "./AIFaqSection";
import Footer from "./Footer";
import BlubitTrade from './BlubitTrade';

const HomePage = () => {
  return (
    <>
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <BenefitsSection />
      <RobotSection />
      <AITradersFeatures />
      <BlubitSubscription />
      <ConnectWallet />
      <BlubitTrade />

      <BlubitWorkflow />
      <AIFaqSection />
      <Footer />
    </>
  );
};

export default HomePage;
