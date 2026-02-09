import React from 'react';
import { useNavigate } from 'react-router-dom';

const Pricing = () => {
  const navigate = useNavigate();

  const plans = [
    {
      title: "Monthly",
      price: "$9.99",
      duration: "/ month",
      features: ["AI Workout Generator", "Basic Form Correction", "Progress Tracking", "Cancel Anytime"],
      buttonText: "Get Started",
      recommended: false,
      color: "border-gray-600"
    },
    {
      title: "6 Months",
      price: "$49.99",
      duration: "/ 6 months",
      save: "Save 15%",
      features: ["Everything in Monthly", "Advanced AI Analysis", "Priority Support", "Diet Plan Suggestions"],
      buttonText: "Join Now",
      recommended: true,
      color: "border-blue-500"
    },
    {
      title: "Yearly",
      price: "$89.99",
      duration: "/ year",
      save: "Save 25%",
      features: ["All Pro Features", "1-on-1 AI Coaching Mode", "Offline Access", "Exclusive Badges"],
      buttonText: "Best Value",
      recommended: false,
      color: "border-green-500"
    }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-16 text-white">
      
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400 mb-4">
          Invest in Your Health
        </h2>
        <p className="text-gray-400 text-lg">Choose the plan that fits your journey.</p>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <div 
            key={index} 
            className={`relative bg-gray-800/60 backdrop-blur-xl rounded-2xl p-8 border hover:scale-105 transition-transform duration-300 flex flex-col ${plan.recommended ? 'border-blue-500 shadow-2xl shadow-blue-900/40' : 'border-white/10'}`}
          >
            {/* Recommended Badge */}
            {plan.recommended && (
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                Most Popular
              </div>
            )}

            {/* Title & Price */}
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-gray-300 mb-2">{plan.title}</h3>
              <div className="flex justify-center items-end">
                <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                <span className="text-gray-500 ml-1 mb-1 text-sm">{plan.duration}</span>
              </div>
              {plan.save && (
                <span className="inline-block mt-2 px-3 py-1 bg-green-500/20 text-green-400 text-xs rounded-full font-bold">
                  {plan.save}
                </span>
              )}
            </div>

            {/* Features List */}
            <ul className="space-y-4 mb-8 flex-grow">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-center text-gray-300 text-sm">
                  <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  {feature}
                </li>
              ))}
            </ul>

            {/* Action Button */}
            <button 
              onClick={() => navigate('/register')}
              className={`w-full py-3 rounded-xl font-bold transition duration-300 ${
                plan.recommended 
                  ? 'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white shadow-lg' 
                  : 'bg-gray-700 hover:bg-gray-600 text-white'
              }`}
            >
              {plan.buttonText}
            </button>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Pricing;