const LoadingSpinner = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div
        className={`${sizeClasses[size]} border-4 border-neutral-light border-t-accent rounded-full animate-spin`}
      />
    </div>
  );
};

export const FullPageSpinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-neutral-light">
    <div className="text-center">
      <LoadingSpinner size="xl" />
      <p className="mt-4 text-neutral-dark font-medium">Loading...</p>
    </div>
  </div>
);

export default LoadingSpinner;
