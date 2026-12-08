import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import useCachedImage, { imageQueryKey } from "../hooks/useCachedImage";

interface BlurImageProps {
  src: string;
  alt: string;
  className?: string;
  onLoad?: () => void;
}

// Cloudinary builds a tiny copy of the image from the URL, used as the preview
const previewUrl = (src: string) =>
  src.replace("/image/upload/", "/image/upload/w_40,q_auto:low,f_auto/");

// Fills its parent, which needs to be `relative` and `overflow-hidden`
function BlurImage({ src, alt, className, onLoad }: BlurImageProps) {
  const queryClient = useQueryClient();
  const imageSrc = useCachedImage(src);
  // Skip the preview if the image was already cached when this card appeared
  const [isLoaded, setIsLoaded] = useState(
    () => queryClient.getQueryData(imageQueryKey(src)) !== undefined
  );

  return (
    <>
      {!isLoaded && (
        <>
          <div className="absolute inset-0 animate-pulse bg-stone-200 dark:bg-stone-700" />
          <img
            src={previewUrl(src)}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover blur-md scale-110"
          />
        </>
      )}
      <img
        src={imageSrc}
        alt={alt}
        onLoad={() => {
          setIsLoaded(true);
          onLoad?.();
        }}
        // No opacity transition: the sharp image replaces the preview at once.
        // Filter and transform still animate for the hover effect.
        className={`absolute inset-0 w-full h-full object-cover
                    transition-[filter,transform] duration-500 ease-in-out
                    ${isLoaded ? "opacity-100" : "opacity-0"}
                    ${className ?? ""}`}
      />
    </>
  );
}

export default BlurImage;
