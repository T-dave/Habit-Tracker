import { getTasks } from '@/data/init';
import React, { createContext, useState, useContext } from 'react';

interface DataContextType{
    tasks:any;
    setTasks:any;
}
const DataContext = createContext<DataContextType | undefined>(undefined);

// 2. Create a custom provider component
export const DataProvider = ({ children }:any) => {
    const [tasks, setTasks] = useState([]);

  return (
    <DataContext.Provider value={{ tasks, setTasks }}>
      {children}
    </DataContext.Provider>
  );
};

// 3. Create a custom hook for easy consumption
export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
