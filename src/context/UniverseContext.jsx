import { createContext, useContext, useState } from "react";

const UniverseContext = createContext();

const defaultMode = {
  id: "",
  title: "Ahmed Mohamed",
  subtitle: "Product · Projects · Events · Digital Experiences",
  description:
    "Choose a career profile below to explore relevant strengths, projects, and experience. Each profile opens its matching CV.",
  color: "#64748b",
  icon: "🧭",
};

export const UniverseProvider = ({ children }) => {
  const [activeMode, setActiveMode] = useState(defaultMode);
  const [hasSelectedMode, setHasSelectedMode] = useState(false);

  const changeMode = (mode) => {
    setActiveMode(mode);
    setHasSelectedMode(true);
  };

  return (
    <UniverseContext.Provider
      value={{
        activeMode,
        setActiveMode: changeMode,
        hasSelectedMode,
      }}
    >
      {children}
    </UniverseContext.Provider>
  );
};

export const useUniverse = () => useContext(UniverseContext);
