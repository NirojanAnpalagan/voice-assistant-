
import React from 'react';
import { Package } from '../types';
import PackageCard from './PackageCard';

interface PackageShowcaseProps {
  packages: Package[];
  onBook: () => void;
}

const PackageShowcase: React.FC<PackageShowcaseProps> = ({ packages, onBook }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-purple-300 border-b-2 border-purple-500/50 pb-2">Our Packages</h2>
      <div className="space-y-4">
        {packages.map((pkg) => (
          <PackageCard key={pkg.name} pkg={pkg} />
        ))}
      </div>
      <button 
        onClick={onBook}
        className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition-opacity shadow-lg"
      >
        Book a Free Consultation
      </button>
    </div>
  );
};

export default PackageShowcase;
