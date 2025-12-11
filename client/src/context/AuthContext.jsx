import { createContext, useState, useEffect } from "react";
import api from "../api";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("gm_token"));
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!token) {
      localStorage.removeItem("gm_token");
      setUser(null);
      return;
    }

    localStorage.setItem("gm_token", token);

    // Fetch user details
    api
      .get("/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setUser(res.data.user);

        // Get & send user location
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(async (pos) => {
            try {
              await api.post(
                "/auth/update-location",
                {
                  id: res.data.user.id,
                  lat: pos.coords.latitude,
                  long: pos.coords.longitude,
                },
                {
                  headers: { Authorization: `Bearer ${token}` },
                }
              );
            } catch (err) {
              console.log("Location update failed:", err);
            }
          });
        }
      })
      .catch(() => setUser(null));
  }, [token]);

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("gm_token");
  };

  return (
    <AuthContext.Provider value={{ token, setToken, user, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
