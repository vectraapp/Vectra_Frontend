import { motion } from 'framer-motion';

const shimmerAnimation = {
  initial: { x: '-100%' },
  animate: {
    x: '100%',
    transition: {
      repeat: Infinity,
      duration: 1.5,
      ease: 'linear',
    },
  },
};

const Skeleton = ({ className = '', variant = 'rectangular', animation = 'pulse' }) => {
  const baseClasses = 'bg-gray-200 overflow-hidden relative';

  const variantClasses = {
    rectangular: 'rounded-lg',
    circular: 'rounded-full',
    text: 'rounded h-4',
    card: 'rounded-2xl',
  };

  if (animation === 'shimmer') {
    return (
      <div className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
          variants={shimmerAnimation}
          initial="initial"
          animate="animate"
        />
      </div>
    );
  }

  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${className} skeleton`} />
  );
};

const SkeletonText = ({ lines = 3, className = '' }) => {
  return (
    <div className={`space-y-3 ${className}`}>
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton
          key={index}
          variant="text"
          className={index === lines - 1 ? 'w-3/4' : 'w-full'}
        />
      ))}
    </div>
  );
};

const SkeletonAvatar = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
  };

  return <Skeleton variant="circular" className={`${sizes[size]} ${className}`} />;
};

const SkeletonCard = ({ className = '' }) => {
  return (
    <div className={`bg-white rounded-2xl p-6 shadow-sm border border-gray-100 ${className}`}>
      <div className="flex items-center mb-4">
        <SkeletonAvatar size="md" />
        <div className="ml-4 flex-1">
          <Skeleton variant="text" className="w-32 h-4 mb-2" />
          <Skeleton variant="text" className="w-24 h-3" />
        </div>
      </div>
      <SkeletonText lines={3} />
      <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
        <Skeleton variant="rectangular" className="w-20 h-8" />
        <Skeleton variant="rectangular" className="w-24 h-10" />
      </div>
    </div>
  );
};

const SkeletonQuestionCard = ({ className = '' }) => {
  return (
    <div className={`bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 ${className}`}>
      <div className="h-3 bg-gradient-to-r from-gray-200 to-gray-300" />
      <div className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <Skeleton variant="text" className="w-24 h-5 mb-2" />
            <Skeleton variant="text" className="w-48 h-4" />
          </div>
          <Skeleton variant="rectangular" className="w-16 h-6 rounded-full" />
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          <Skeleton variant="rectangular" className="w-20 h-6 rounded-full" />
          <Skeleton variant="rectangular" className="w-24 h-6 rounded-full" />
          <Skeleton variant="rectangular" className="w-16 h-6 rounded-full" />
        </div>

        <div className="flex justify-between items-center pt-4 border-t border-gray-100">
          <div className="flex items-center space-x-3">
            <Skeleton variant="rectangular" className="w-8 h-8 rounded-lg" />
            <Skeleton variant="text" className="w-16 h-4" />
          </div>
          <Skeleton variant="rectangular" className="w-24 h-10 rounded-xl" />
        </div>
      </div>
    </div>
  );
};

const SkeletonDashboard = () => {
  return (
    <div className="space-y-6">
      {/* Welcome Card */}
      <div className="bg-gradient-to-r from-gray-200 to-gray-300 rounded-3xl p-8">
        <div className="flex justify-between items-start">
          <div>
            <Skeleton variant="text" className="w-64 h-8 mb-2 bg-white/30" />
            <Skeleton variant="text" className="w-48 h-4 bg-white/20" />
          </div>
          <Skeleton variant="rectangular" className="w-32 h-10 rounded-xl bg-white/30" />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <Skeleton variant="rectangular" className="w-12 h-12 rounded-xl mb-4" />
            <Skeleton variant="text" className="w-20 h-3 mb-2" />
            <Skeleton variant="text" className="w-16 h-8" />
          </div>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <SkeletonCard />
          <SkeletonCard />
        </div>
        <div className="space-y-6">
          <SkeletonCard />
          <SkeletonCard />
        </div>
      </div>
    </div>
  );
};

const SkeletonBrowse = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <Skeleton variant="text" className="w-48 h-8 mb-2" />
          <Skeleton variant="text" className="w-32 h-4" />
        </div>
        <Skeleton variant="rectangular" className="w-32 h-10 rounded-xl" />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton key={index} variant="rectangular" className="w-24 h-10 rounded-xl" />
        ))}
      </div>

      {/* Question Cards Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <SkeletonQuestionCard key={index} />
        ))}
      </div>
    </div>
  );
};

const SkeletonProfile = () => {
  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-gray-200 to-gray-300" />
        <div className="px-8 pb-6">
          <div className="flex items-end -mt-16 mb-4">
            <SkeletonAvatar size="xl" className="border-4 border-white" />
            <div className="ml-5 pb-2">
              <Skeleton variant="text" className="w-48 h-8 mb-2" />
              <Skeleton variant="text" className="w-32 h-4" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-100">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="text-center">
                <Skeleton variant="text" className="w-12 h-8 mx-auto mb-1" />
                <Skeleton variant="text" className="w-20 h-4 mx-auto" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={index} variant="rectangular" className="w-32 h-12 rounded-xl" />
        ))}
      </div>

      {/* Content */}
      <div className="grid md:grid-cols-2 gap-4">
        <SkeletonCard />
        <SkeletonCard />
      </div>
    </div>
  );
};

export {
  Skeleton,
  SkeletonText,
  SkeletonAvatar,
  SkeletonCard,
  SkeletonQuestionCard,
  SkeletonDashboard,
  SkeletonBrowse,
  SkeletonProfile,
};

export default Skeleton;
