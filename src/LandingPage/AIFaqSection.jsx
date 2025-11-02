import React, { useState } from 'react';
import { ChevronRight, Plus } from 'lucide-react';
import Character from "../assets/Character.png";

const AIFaqSection = () => {
  const [expandedIndex, setExpandedIndex] = useState(0);

  const faqs = [
    {
      question: "What is Artificial Intelligence?",
      answer: "Artificial intelligence (AI) refers to computer systems capable of performing complex tasks that historically only a human could do, such as reasoning, making decisions, or solving problems. Today, the term AI refers to a specific set of technologies that allow machines to perceive, learn, reason, and perform tasks that typically require human intelligence."
    },
    {
      question: "How does Machine Learning relate to Artificial Intelligence?",
      answer: "Machine Learning is a subset of AI that focuses on training algorithms to learn from and make predictions based on data. It enables systems to automatically improve from experience without being explicitly programmed."
    },
    {
      question: "Is Artificial Intelligence replacing human jobs?",
      answer: "AI is transforming the job market by automating routine tasks, but it also creates new opportunities. Rather than completely replacing humans, AI typically augments human capabilities and shifts the focus to more creative and strategic work."
    },
    {
      question: "What are the different types of Artificial Intelligence?",
      answer: "AI can be categorized into Narrow AI (designed for specific tasks), General AI (human-level intelligence across tasks), and Super AI (surpasses human intelligence). Currently, we only have Narrow AI in practical applications."
    }
  ];

  return (
    <div className="min-h-screen text-white py-12 px-4 md:px-8 flex items-center justify-center">
      <div className="max-w-7xl w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
         
          <div className="relative flex items-center justify-center order-2 lg:order-1">
            <div className="relative w-full max-w-md">
              <img 
               src={Character}
              />
            </div>
          </div>

          <div className="order-1 lg:order-2">
      
            <div className="mb-8">
              <p className="text-xs uppercase tracking-wider text-gray-200 mb-3">( FAQ )</p>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-100 leading-tight">
                Everything you need<br />
                to know about
              </h1>
            </div>

            <div className="space-y-4 mb-6">
              {faqs.map((faq, index) => (
                <div 
                  key={index}
                  className="border-b border-gray-300 pb-4 cursor-pointer"
                  onClick={() => setExpandedIndex(expandedIndex === index ? -1 : index)}
                >
                  <div className="flex justify-between items-start gap-4">
                    <h3 className="text-base md:text-lg font-semibold text-gray-300 flex-1">
                      {faq.question}
                    </h3>
                    <button className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full hover:bg-gray-200 transition-colors">
                      <Plus 
                        className={`w-4 h-4 transition-transform ${
                          expandedIndex === index ? 'rotate-45' : ''
                        }`}
                      />
                    </button>
                  </div>
                  {expandedIndex === index && (
                    <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <button className="border-2 border-white rounded-full px-6 py-2.5 text-sm font-semibold hover:bg-black hover:text-white transition-all flex items-center gap-2 group">
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              Explore more
            </button>

          </div>

        </div>

      </div>
    </div>
  );
};

export default AIFaqSection;