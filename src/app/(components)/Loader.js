import { PulseLoader, RingLoader, BounceLoader, ClipLoader } from 'react-spinners';

export const Loader = ({ 
  type = 'pulse', 
  size = 'medium', 
  color = '#ED47FF',
  className = '' 
}) => {
  const sizeMap = {
    small: { pulse: 8, ring: 30, bounce: 30, clip: 20 },
    medium: { pulse: 12, ring: 40, bounce: 40, clip: 30 },
    large: { pulse: 16, ring: 60, bounce: 60, clip: 40 }
  };

  const loaderSize = sizeMap[size][type];

  const loaderProps = {
    color,
    size: loaderSize,
    className
  };

  switch (type) {
    case 'ring':
      return <RingLoader {...loaderProps} />;
    case 'bounce':
      return <BounceLoader {...loaderProps} />;
    case 'clip':
      return <ClipLoader {...loaderProps} />;
    default:
      return <PulseLoader {...loaderProps} />;
  }
};

// Full page loader
export const PageLoader = ({ message = 'Loading...' }) => {
  return (
    <div className="fixed inset-0 bg-white bg-opacity-90 flex flex-col items-center justify-center z-50">
      <Loader type="ring" size="large" color="#ED47FF" />
      <p className="mt-4 text-gray-600 font-medium">{message}</p>
    </div>
  );
};

// Inline loader for buttons
export const ButtonLoader = ({ size = 'small' }) => {
  return <Loader type="clip" size={size} color="#ffffff" />;
};

// Card/Section loader
export const SectionLoader = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <Loader type="pulse" size="medium" color="#ED47FF" />
      <p className="mt-4 text-gray-500 text-sm">{message}</p>
    </div>
  );
};