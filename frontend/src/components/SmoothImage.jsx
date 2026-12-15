import React, { useEffect, useRef, useState } from 'react';

/**
 * SmoothImage
 * -----------
 * Prevents progressive top-to-bottom "bit-by-bit" image painting.
 * Keeps the image hidden until 100% loaded & decoded, then reveals the full
 * photo smoothly all at once. If already cached in memory, renders immediately.
 */
const SmoothImage = ({
  src,
  alt = '',
  className = '',
  wrapperClassName = '',
  showPlaceholder = true,
  eager = false,
  ...rest
}) => {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  const handleLoad = () => {
    const img = imgRef.current;
    if (img && typeof img.decode === 'function') {
      img
        .decode()
        .then(() => setLoaded(true))
        .catch(() => setLoaded(true));
    } else {
      setLoaded(true);
    }
  };

  if (!showPlaceholder) {
    return (
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : 'auto'}
        onLoad={handleLoad}
        onError={() => setLoaded(true)}
        className={`${className} transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
        {...rest}
      />
    );
  }

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-neutral-900/70 animate-pulse"
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : 'auto'}
        onLoad={handleLoad}
        onError={() => setLoaded(true)}
        className={`${className} transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
        {...rest}
      />
    </div>
  );
};

export default SmoothImage;
