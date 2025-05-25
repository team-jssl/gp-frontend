import { useEffect } from "react";

export default function useEnableDragZoom(networkRef, activeButton) {
  useEffect(() => {
    const network = networkRef.current;
    if (!network) return;

    if (activeButton === "button5") {
      network.setOptions({
        interaction: {
          dragNodes: true,
          dragView: true,
          zoomView: true,
        },
      });
    } else {
      network.setOptions({
        interaction: {
          dragNodes: false,
          dragView: false,
          zoomView: false,
        },
      });
    }
  }, [networkRef, activeButton]);
}