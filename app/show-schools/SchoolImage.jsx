'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const SchoolImage = ({ src, alt }) => {
  const [imgSrc, setImgSrc] = useState(src);

  // When the src prop changes, update the state
  useEffect(() => {
    setImgSrc(src);
  }, [src]);

  return (
    <Image
      // Use the state variable as the source
      src={imgSrc || '/placeholder.png'}
      alt={alt}
      fill={true}
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      style={{ objectFit: 'cover' }}
      className="transition-opacity duration-300"
      // If an error occurs, update the state to the placeholder.
      // This will only happen once, preventing a loop.
      onError={() => {
        setImgSrc('/placeholder.png');
      }}
    />
  );
};

export default SchoolImage;