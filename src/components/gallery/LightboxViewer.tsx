import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { ProjectImage } from '../../types/studio';

interface LightboxViewerProps {
  images: ProjectImage[];
  currentIndex: number | null;
  projectTitle: string;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function LightboxViewer({
  images,
  currentIndex,
  projectTitle,
  onClose,
  onChangeIndex,
}: LightboxViewerProps) {
  const isOpen = currentIndex !== null && images[currentIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((currentIndex + 1) % images.length);
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((currentIndex - 1 + images.length) % images.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, images.length, onClose, onChangeIndex]);

  const activeImage = currentIndex !== null ? images[currentIndex] : null;

  return (
    <AnimatePresence>
      {isOpen && activeImage && currentIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} image gallery viewer`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] bg-[#151515]/95 backdrop-blur-sm flex flex-col justify-between p-5 sm:p-8"
          onClick={onClose}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between text-[#FCFBF8]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-4 text-xs tracking-[0.14em] text-[#B9AA98]">
              <span className="tabular-nums">
                {String(currentIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-[#FCFBF8]">{projectTitle}</span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close full-screen gallery"
              className="w-11 h-11 flex items-center justify-center border border-[#FCFBF8]/25 text-[#FCFBF8] hover:border-[#A58A66] hover:text-[#A58A66] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Image Stage */}
          <div
            className="relative flex-1 my-6 flex items-center justify-center min-h-0"
            onClick={(event) => event.stopPropagation()}
          >
            {images.length > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex((currentIndex - 1 + images.length) % images.length)}
                aria-label="Previous image"
                className="absolute left-0 sm:left-2 z-10 w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center bg-[#151515]/70 border border-[#FCFBF8]/25 text-[#FCFBF8] hover:border-[#A58A66] hover:text-[#A58A66] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <figure className="max-h-full max-w-5xl w-full flex flex-col items-center justify-center px-14 sm:px-20">
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto max-w-full object-contain shadow-2xl"
              />
              <figcaption className="mt-4 text-sm text-[#D9D2C7] text-center max-w-2xl">
                {activeImage.caption}
              </figcaption>
            </figure>

            {images.length > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex((currentIndex + 1) % images.length)}
                aria-label="Next image"
                className="absolute right-0 sm:right-2 z-10 w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center bg-[#151515]/70 border border-[#FCFBF8]/25 text-[#FCFBF8] hover:border-[#A58A66] hover:text-[#A58A66] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Thumbnail Strip */}
          {images.length > 1 && (
            <div
              className="flex items-center justify-center gap-3 overflow-x-auto pb-1"
              onClick={(event) => event.stopPropagation()}
            >
              {images.map((image, idx) => (
                <button
                  key={`${image.src}-${idx}`}
                  type="button"
                  onClick={() => onChangeIndex(idx)}
                  aria-label={`View image ${idx + 1}: ${image.caption}`}
                  className={`w-16 h-12 overflow-hidden border transition-all shrink-0 cursor-pointer ${
                    idx === currentIndex
                      ? 'border-[#A58A66] opacity-100'
                      : 'border-transparent opacity-45 hover:opacity-80'
                  }`}
                >
                  <img
                    src={image.src}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
