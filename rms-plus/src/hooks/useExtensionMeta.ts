import { useQuery } from "@tanstack/react-query";

export function useExtensionMeta() {
  return useQuery({
    queryKey: ["extension-meta"],
    queryFn: async () => {
      const m = chrome.runtime.getManifest();
      return {
        name: String(m.name),
        version: String(m.version),
      };
    },
  });
}
