import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import "react-native-get-random-values";

const TOKEN_KEY = "userAuthToken";
const DATE_KEY = "firstDownloadDate";

function randomId(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function todayStamp(): string {
  const d = new Date();
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}/${d.getFullYear()}`;
}

export const useTokenParams = (): {
  token: string | null;
  firstDownloadDate: string | null;
  isFirstDownload: boolean;
  isLoading: boolean;
} => {
  const [token, setToken] = useState<string | null>(null);
  const [firstDownloadDate, setFirstDownloadDate] = useState<string | null>(null);
  const [isFirstDownload, setIsFirstDownload] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const storedToken = await AsyncStorage.getItem(TOKEN_KEY);
        const storedDate = await AsyncStorage.getItem(DATE_KEY);
        if (storedDate) {
          setFirstDownloadDate(storedDate);
        } else {
          const stamp = todayStamp();
          await AsyncStorage.setItem(DATE_KEY, stamp);
          setFirstDownloadDate(stamp);
        }
        if (storedToken) {
          setToken(storedToken);
          setIsFirstDownload(false);
        } else {
          const created = randomId();
          await AsyncStorage.setItem(TOKEN_KEY, created);
          setToken(created);
          setIsFirstDownload(true);
        }
      } catch (error) {
        console.error("Error accessing AsyncStorage:", error);
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, []);

  return { token, firstDownloadDate, isFirstDownload, isLoading };
};
