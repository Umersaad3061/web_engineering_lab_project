import { createContext, useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

export const AppContext = createContext(null);

const AppContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");
  const [credit, setCredit] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [history, setHistory] = useState([]);
  const [demoPayments, setDemoPayments] = useState(false);
  const [loadingCredits, setLoadingCredits] = useState(false);

  const backendUrl = (
    import.meta.env.VITE_BACKEND_URL || "http://localhost:4000"
  ).replace(/\/+$/, "");

  const navigate = useNavigate();

  const authHeaders = useCallback(
    () => ({
      Authorization: `Bearer ${token}`,
    }),
    [token]
  );

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    setToken("");
    setUser(null);
    setCredit(0);
    setTransactions([]);
    setHistory([]);
    navigate("/");
  }, [navigate]);

  const loadCreditsData = useCallback(async () => {
    if (!token) return;
    setLoadingCredits(true);
    try {
      const { data } = await axios.get(`${backendUrl}/api/user/credits`, {
        headers: authHeaders(),
      });

      if (data.success) {
        setCredit(data.credits);
        setUser(data.user);
        setTransactions(data.transactions || []);
        setDemoPayments(Boolean(data.demoPayments));
      }
    } catch (error) {
      if (error.response?.status === 401) {
        logout();
        toast.info("Session expired. Please log in again.");
      } else {
        toast.error(
          error.response?.data?.message || "Unable to fetch credit balance."
        );
      }
    } finally {
      setLoadingCredits(false);
    }
  }, [authHeaders, backendUrl, logout, token]);

  const loadHistory = useCallback(async () => {
    if (!token) return;
    try {
      const { data } = await axios.get(`${backendUrl}/api/image/history`, {
        headers: authHeaders(),
      });
      if (data.success) {
        setHistory(data.images || []);
      }
    } catch {
      // Non-blocking history fetch
    }
  }, [authHeaders, backendUrl, token]);

  const deleteHistoryImage = useCallback(
    async (imageId) => {
      if (!token) return false;
      try {
        const { data } = await axios.delete(
          `${backendUrl}/api/image/history/${imageId}`,
          { headers: authHeaders() }
        );
        if (data.success) {
          setHistory((prev) => prev.filter((item) => item._id !== imageId));
          toast.success("Removed from history");
          return true;
        }
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to delete image.");
      }
      return false;
    },
    [authHeaders, backendUrl, token]
  );

  const generateImage = useCallback(
    async (prompt, stylePreset = "none") => {
      if (!token) {
        setShowLogin(true);
        return null;
      }

      try {
        const { data } = await axios.post(
          `${backendUrl}/api/image/generate-image`,
          { prompt, stylePreset },
          { headers: authHeaders() }
        );

        if (data.success) {
          setCredit(data.creditBalance);
          if (data.isDemo) {
            toast.info("Demo preview generated (configure CLIPDROP_API for live AI).");
          }
          setHistory((prev) => [
            {
              _id: data.imageId,
              prompt,
              stylePreset: data.stylePreset,
              imageUrl: data.resultImage,
              isDemo: data.isDemo,
              createdAt: data.createdAt || new Date().toISOString(),
            },
            ...prev,
          ]);
          return data;
        }
        toast.error(data.message || "Could not generate image.");
        return null;
      } catch (error) {
        const status = error.response?.status;
        const message =
          error.response?.data?.message || "Error generating image.";
        toast.error(message);

        if (status === 402 || error.response?.data?.creditBalance === 0) {
          setCredit(0);
          navigate("/buy");
        } else if (status === 401) {
          logout();
          setShowLogin(true);
        }
        return null;
      }
    },
    [authHeaders, backendUrl, logout, navigate, token]
  );

  useEffect(() => {
    if (token) {
      loadCreditsData();
      loadHistory();
    }
  }, [token, loadCreditsData, loadHistory]);

  const value = {
    user,
    setUser,
    showLogin,
    setShowLogin,
    backendUrl,
    token,
    setToken,
    credit,
    setCredit,
    transactions,
    history,
    demoPayments,
    loadingCredits,
    authHeaders,
    loadCreditsData,
    loadHistory,
    deleteHistoryImage,
    generateImage,
    logout,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContextProvider;
