
import React from 'react';

interface PricingScreenProps {
  setActiveView: (view: 'dashboard') => void;
}

const PlanCard: React.FC<{
  planName: string;
  price: string;
  priceDetails: string;
  features: string[];
  isFeatured?: boolean;
}> = ({ planName, price, priceDetails, features, isFeatured }) => (
  <div className={`flex flex-col p-6 rounded-2xl border ${isFeatured ? 'bg-brand-purple/10 border-brand-purple' : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700'}`}>
    <div className="flex-1">
      <h3 className={`text-xl font-bold ${isFeatured ? 'text-brand-purple' : 'text-gray-900 dark:text-white'}`}>{planName}</h3>
      <p className="mt-2 text-4xl font-extrabold text-gray-900 dark:text-white">{price}</p>
      <p className="text-gray-500 dark:text-gray-400">{priceDetails}</p>
      <ul className="mt-6 space-y-3 text-gray-700 dark:text-gray-300">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center">
            <svg className="w-5 h-5 mr-2 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
    <button className={`mt-8 w-full py-3 font-semibold rounded-lg transition-colors ${isFeatured ? 'bg-brand-purple text-white hover:bg-opacity-90' : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600'}`}>
      Choose Plan
    </button>
  </div>
);

export const PricingScreen: React.FC<PricingScreenProps> = ({ setActiveView }) => {
  
  const handleResetUsage = () => {
      localStorage.removeItem('genlux_usage');
      alert('Free tier usage has been reset for demonstration purposes.');
  };

  return (
    <div className="p-4 md:p-6 max-w-5xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
          Find a plan to power your projects
        </h1>
        <p className="mt-4 text-xl text-gray-600 dark:text-gray-400">
          Start for free, then upgrade to a paid plan for more features and generations.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <PlanCard
          planName="Free"
          price="₹0"
          priceDetails="Get started"
          features={[
            '2 Image Generations',
            '1 Video Generation (5s)',
          ]}
        />
        <PlanCard
          planName="Pro"
          price="₹299"
          priceDetails="per month"
          features={[
            '30 Image Generations',
            '30 Video Generations (30s)',
            'Priority Access',
          ]}
          isFeatured={true}
        />
        <PlanCard
          planName="Business"
          price="₹499"
          priceDetails="per month"
          features={[
            '75 Image Generations',
            '50 Video Generations',
            'Team Features',
          ]}
        />
        <PlanCard
          planName="Enterprise"
          price="₹999"
          priceDetails="per month"
          features={[
            'Unlimited Generations',
            'Dedicated Support',
            'Custom Models',
          ]}
        />
      </div>
       <div className="text-center mt-12">
            <button 
              onClick={handleResetUsage} 
              className="text-sm text-gray-500 hover:text-gray-300 underline"
            >
              Reset Free Tier Usage (Demo)
            </button>
          </div>
    </div>
  );
};
