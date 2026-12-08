import { useQuery } from "@tanstack/react-query";

export const imageQueryKey = (src: string) => ["image", src];

// Downloads the file once and returns a local URL pointing at the cached copy
const fetchImage = async (src: string) => {
  const response = await fetch(src);
  if (!response.ok) throw new Error(`Image request failed: ${response.status}`);
  return URL.createObjectURL(await response.blob());
};

function useCachedImage(src: string) {
  const { data, isError } = useQuery({
    queryKey: imageQueryKey(src),
    queryFn: () => fetchImage(src),
    // Never refetch or discard: the local URL stays valid until the page reloads
    staleTime: Infinity,
    gcTime: Infinity,
    retry: 1,
  });

  // If fetching fails (e.g. a host that blocks it), let <img> load the original
  return isError ? src : data;
}

export default useCachedImage;
