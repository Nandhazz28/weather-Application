import { useContext } from "react";
import { LocationContext } from "../context/LocationContext.jsx";

export const useLocation = () => {
  const ctx = useContext(LocationContext);
  if (!ctx) throw new Error("useLocation must be used within a LocationProvider");
  return ctx;
};

export default useLocation;
