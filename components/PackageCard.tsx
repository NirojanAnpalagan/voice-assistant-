
import React from 'react';
import { Package } from '../types';

interface PackageCardProps {
  pkg: Package;
}

const PackageCard: React.FC<PackageCardProps> = ({ pkg }) => {
  const Icon = pkg.icon;

  return (
    <div className="bg-gray-800/50 rounded-lg p-4 border border-purple-800/50 transition-all hover:border-purple-600 hover:shadow-lg hover:shadow-purple-500/10">
      <div className="flex items-center space-x-4 mb-3">
        <div className="text-purple-400 text-2xl">
            <Icon />
        </div>
        <h3 className="font-bold text-lg text-white">{pkg.name}</h3>
      </div>
      <ul className="text-sm text-gray-300 space-y-2 pl-2 border-l-2 border-purple-900 ml-4">
        <li><i className="fas fa-users mr-2 text-purple-400"></i>{pkg.team}</li>
        <li><i className="fas fa-calendar-alt mr-2 text-purple-400"></i>{pkg.coverage}</li>
        <li><i className="fas fa-book-open mr-2 text-purple-400"></i>{pkg.album}</li>
        <li><i className="fas fa-video mr-2 text-purple-400"></i>{pkg.video}</li>
        <li><i className="fas fa-image mr-2 text-purple-400"></i>{pkg.frames}</li>
      </ul>
    </div>
  );
};

export default PackageCard;
