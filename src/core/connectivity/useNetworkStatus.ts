import { useEffect, useState } from "react";
import NetInfo from "@react-native-community/netinfo";

/** Device connectivity. `undefined` reachability remains optimistically online. */
export function useNetworkStatus(): boolean {
  const [online, setOnline] = useState(true);
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      if (state.isConnected !== false && state.isInternetReachable !== false) setOnline(true);
      else setOnline(false);
    });
    return unsubscribe;
  }, []);
  return online;
}
