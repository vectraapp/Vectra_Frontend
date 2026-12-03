import { useEffect, useState, useCallback } from 'react';
import { FiX, FiChevronLeft, FiChevronRight, FiZoomIn, FiZoomOut, FiMaximize2, FiDownload } from 'react-icons/fi';
import { useAuth } from '../../contexts/AuthContext';
import { enableScreenshotPrevention, disableScreenshotPrevention } from '../../utils/screenshotPrevention';
import LoadingSpinner from '../common/LoadingSpinner';

const QuestionViewer = ({ question, onClose }) => {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const images = question?.images || [question?.imageUrl];


  const handleImageLoad = () => {
    setLoading(false);
  };

  const handlePrevious = useCallback(() => {
    setCurrentPage((prev) => (prev > 0 ? prev - 1 : prev));
    setLoading(true);
  }, []);

  const handleNext = useCallback(() => {
    setCurrentPage((prev) => (prev < images.length - 1 ? prev + 1 : prev));
    setLoading(true);
  }, [images.length]);

  const handleZoomIn = useCallback(() => {
    setZoom((prev) => Math.min(prev + 0.25, 3));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoom((prev) => Math.max(prev - 0.25, 0.5));
  }, []);

  const handleResetZoom = () => {
    setZoom(1);
  };

  useEffect(() => {
    enableScreenshotPrevention();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrevious();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === '+' || e.key === '=') handleZoomIn();
      if (e.key === '-') handleZoomOut();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      disableScreenshotPrevention();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentPage, onClose, handlePrevious, handleNext, handleZoomIn, handleZoomOut]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-gray-900 to-black z-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 md:px-6 md:py-4 bg-black/50 backdrop-blur-sm border-b border-white/10">
        <div className="flex items-center space-x-4">
          <div className="hidden sm:block">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-white font-bold text-sm">{question.courseCode?.slice(0, 2)}</span>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-white text-sm md:text-base">{question.courseCode}</h3>
            <p className="text-xs md:text-sm text-gray-400 capitalize">{question.year} {question.type}</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-1 md:space-x-2">
          {/* Zoom Controls - Hidden on small screens */}
          <div className="hidden md:flex items-center bg-white/10 rounded-lg p-1 mr-2">
            <button
              onClick={handleZoomOut}
              disabled={zoom <= 0.5}
              className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              title="Zoom Out (-)"
            >
              <FiZoomOut size={18} />
            </button>
            <span className="px-3 text-white text-sm font-medium min-w-[60px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={handleZoomIn}
              disabled={zoom >= 3}
              className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              title="Zoom In (+)"
            >
              <FiZoomIn size={18} />
            </button>
          </div>

          <button
            onClick={handleResetZoom}
            className="hidden md:flex p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
            title="Reset Zoom"
          >
            <FiMaximize2 size={18} />
          </button>

          <button
            onClick={toggleFullscreen}
            className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
            title="Toggle Fullscreen"
          >
            <FiMaximize2 size={18} />
          </button>

          <button
            onClick={onClose}
            className="p-2 text-white hover:bg-red-500/20 hover:text-red-400 rounded-lg transition-colors ml-2"
            title="Close (Esc)"
          >
            <FiX size={20} />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 relative overflow-hidden">
        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={handlePrevious}
              disabled={currentPage === 0}
              className={`absolute left-2 md:left-6 top-1/2 -translate-y-1/2 z-10 p-2 md:p-4 rounded-full bg-black/50 backdrop-blur-sm text-white border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all shadow-xl ${
                currentPage === 0 ? 'opacity-30 cursor-not-allowed' : ''
              }`}
            >
              <FiChevronLeft size={24} className="md:w-8 md:h-8" />
            </button>

            <button
              onClick={handleNext}
              disabled={currentPage === images.length - 1}
              className={`absolute right-2 md:right-6 top-1/2 -translate-y-1/2 z-10 p-2 md:p-4 rounded-full bg-black/50 backdrop-blur-sm text-white border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all shadow-xl ${
                currentPage === images.length - 1 ? 'opacity-30 cursor-not-allowed' : ''
              }`}
            >
              <FiChevronRight size={24} className="md:w-8 md:h-8" />
            </button>
          </>
        )}

        {/* Image Container */}
        <div className="h-full flex items-center justify-center p-4 md:p-8 overflow-auto">
          <div
            className="relative protected-content select-none transition-transform duration-200"
            style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
          >
            {loading && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-900/80 rounded-xl">
                <div className="flex flex-col items-center space-y-4">
                  <LoadingSpinner size="lg" className="text-accent" />
                  <p className="text-white/60 text-sm">Loading question...</p>
                </div>
              </div>
            )}

            <img
              src={images[currentPage]}
              alt={`Question page ${currentPage + 1}`}
              className="max-w-full max-h-[70vh] md:max-h-[75vh] mx-auto rounded-xl shadow-2xl"
              onLoad={handleImageLoad}
              onDragStart={(e) => e.preventDefault()}
              style={{ userSelect: 'none', pointerEvents: 'none' }}
            />

            {/* Watermark Overlay - Multiple watermarks for better coverage */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-xl">
              {[...Array(5)].map((_, row) => (
                <div key={row} className="flex justify-around" style={{ marginTop: `${row * 20}%` }}>
                  {[...Array(3)].map((_, col) => (
                    <p
                      key={`${row}-${col}`}
                      className="text-white/10 text-sm md:text-lg font-bold transform -rotate-45 select-none whitespace-nowrap"
                      style={{ textShadow: '0 0 10px rgba(0,0,0,0.3)' }}
                    >
                      {user?.email}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer with pagination */}
      <div className="px-4 py-3 md:px-6 md:py-4 bg-black/50 backdrop-blur-sm border-t border-white/10">
        <div className="flex items-center justify-between">
          {/* Mobile Zoom Controls */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={handleZoomOut}
              disabled={zoom <= 0.5}
              className="p-2 text-white/70 hover:text-white disabled:opacity-50"
            >
              <FiZoomOut size={20} />
            </button>
            <span className="text-white/70 text-xs">{Math.round(zoom * 100)}%</span>
            <button
              onClick={handleZoomIn}
              disabled={zoom >= 3}
              className="p-2 text-white/70 hover:text-white disabled:opacity-50"
            >
              <FiZoomIn size={20} />
            </button>
          </div>

          {/* Page indicator */}
          <div className="flex-1 flex justify-center">
            {images.length > 1 ? (
              <div className="flex items-center space-x-3">
                <span className="text-white/60 text-sm hidden sm:inline">Page</span>
                <div className="flex items-center space-x-1.5">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setCurrentPage(index);
                        setLoading(true);
                      }}
                      className={`transition-all duration-200 rounded-full ${
                        index === currentPage
                          ? 'bg-accent w-8 h-2'
                          : 'bg-white/30 hover:bg-white/50 w-2 h-2'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-white font-medium text-sm">
                  {currentPage + 1} / {images.length}
                </span>
              </div>
            ) : (
              <span className="text-white/60 text-sm">Single page document</span>
            )}
          </div>

          {/* Keyboard hints - Desktop only */}
          <div className="hidden md:flex items-center space-x-4 text-white/40 text-xs">
            <span><kbd className="px-1.5 py-0.5 bg-white/10 rounded">←</kbd> <kbd className="px-1.5 py-0.5 bg-white/10 rounded">→</kbd> Navigate</span>
            <span><kbd className="px-1.5 py-0.5 bg-white/10 rounded">Esc</kbd> Close</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionViewer;
