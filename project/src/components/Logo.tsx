import React from 'react';

interface LogoProps {
  className?: string;
  width?: number;
  height?: number;
}

const Logo: React.FC<LogoProps> = ({ 
  className = "", 
  width = 300, 
  height = 300 
}) => {
  return (
    <div className={`flex items-center space-x-3 pt-2 ${className}`}>
      {/* Logo Image */}
      <img 
        src="/image/nnnew.png"  // ✅ Place inside /public folder
        alt="Tek Digitals Logo"
        width={width}
        height={height}
        className="object-contain"
      />

      {/* Optional Text */}
      <div className="flex flex-col">
        <span className="text-xl font-bold text-white leading-tight">
          
        </span>
        <span className="text-xs text-gray-8000 font-la -mt-1">
          
        </span>
      </div>
    </div>
  );
};

export default Logo;
