import { useState, useEffect, useCallback } from "react";
import { useAuth } from "./useAuth.js";
import * as historyService from "../services/historyService.js";

export const useSearchHistory = () => {
  const { isAuthenticated } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    if (!isAuthenticated) {
      setHistory([]);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await historyService.fetchSearchHistory();
      setHistory(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    load();
  }, [load]);

  const clear = useCallback(async () => {
    await historyService.clearSearchHistory();
    setHistory([]);
  }, []);

  const removeItem = useCallback(async (id) => {
    await historyService.deleteSearchHistoryItem(id);
    setHistory((prev) => prev.filter((item) => item._id !== id));
  }, []);

  return { history, loading, error, clear, removeItem, refetch: load };
};

export default useSearchHistory;