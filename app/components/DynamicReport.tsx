"use client";

import { useState, useEffect } from "react";
import DXGrid from "./dxcomponents/DXGrid";
import { useUser } from "../context/UserContext";
import { API_BASE_URL } from "../config/api";
import { ERP_MEGA } from "../config/db";

interface TabItem {
  id: number;
  title: string;
  modelId: number;
}

function DynamicReport() {
  const { user } = useUser();
  const [tabs, setTabs] = useState<TabItem[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [tabData, setTabData] = useState<{ [key: number]: any[] }>({});
  const [loading, setLoading] = useState<{ [key: number]: boolean }>({});

  useEffect(() => {
    // Listen for tab open events from navbar
    const handleOpenTab = (event: CustomEvent) => {
      const { modelId, modelName } = event.detail;
      
      // Check if tab already exists
      const existingTabIndex = tabs.findIndex(tab => tab.modelId === modelId);
      
      if (existingTabIndex !== -1) {
        // Tab exists, just select it
        setSelectedIndex(existingTabIndex);
      } else {
        // Create new tab
        const newTab: TabItem = {
          id: Date.now(),
          title: modelName,
          modelId: modelId,
        };
        setTabs([...tabs, newTab]);
        setSelectedIndex(tabs.length); // Select the new tab
      }
    };

    window.addEventListener('openTab' as any, handleOpenTab);
    return () => window.removeEventListener('openTab' as any, handleOpenTab);
  }, [tabs]);

  // Fetch data when tab changes
  useEffect(() => {
    const fetchTabData = async () => {
      if (tabs.length === 0) return;
      
      const currentTab = tabs[selectedIndex];
      if (!currentTab) return;
      
      // Check if data already exists for this tab
      if (tabData[currentTab.modelId]) return;
      
      setLoading({ ...loading, [currentTab.modelId]: true });
      
      try {
        const response = await fetch(API_BASE_URL, {
          method: 'POST',
          headers: {
            'Accept': 'application/json',
            'Sp_Name': '[API].[DynamicReportOperation]',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            Operation: 'Get Data',
            UserID: user?.UserID || 1,
            FileID: currentTab.modelId,
            DatabaseIP: '10.1.245.5',
            DatabaseName: ERP_MEGA,
          }),
        });
        
        const result = await response.json();
        
        if (result.Message === '' && result.List0) {
          setTabData({ ...tabData, [currentTab.modelId]: result.List0 });
        } else {
          console.error('API Error:', result.Message);
          setTabData({ ...tabData, [currentTab.modelId]: [] });
        }
      } catch (error) {
        console.error('Fetch error:', error);
        setTabData({ ...tabData, [currentTab.modelId]: [] });
      } finally {
        setLoading({ ...loading, [currentTab.modelId]: false });
      }
    };
    
    fetchTabData();
  }, [selectedIndex, tabs]);

  

  const handleTabClose = (tabIndex: number) => {
    const newTabs = tabs.filter((_, index) => index !== tabIndex);
    setTabs(newTabs);
    
    // Adjust selected index if needed
    if (selectedIndex >= newTabs.length) {
      setSelectedIndex(Math.max(0, newTabs.length - 1));
    } else if (selectedIndex > tabIndex) {
      setSelectedIndex(selectedIndex - 1);
    }
  };


  return (
    <div className="h-full">
      {tabs.length === 0 ? (
        <div className="flex items-center justify-center h-full">
          <div className="text-center text-gray-500 dark:text-gray-400">
            <p className="text-xl font-semibold mb-2">No tabs open</p>
            <p>Select an item from the menu to get started</p>
          </div>
        </div>
      ) : (
        <div className="h-full flex flex-col">
          {/* Tab Headers */}
          <div className="flex border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
            {tabs.map((tab, index) => (
              <div
                key={tab.id}
                className={`px-4 py-3 cursor-pointer flex items-center space-x-2 border-r border-gray-200 dark:border-gray-700 transition-colors ${
                  selectedIndex === index
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
                onClick={() => setSelectedIndex(index)}
              >
                <span className="font-medium">{tab.title}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTabClose(index);
                  }}
                  className="ml-2 hover:bg-red-500 hover:text-white rounded-full w-5 h-5 flex items-center justify-center text-lg leading-none"
                  title="Close tab"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          
          {/* Tab Content */}
          <div className="flex-1 overflow-auto bg-white dark:bg-gray-800 p-6">
            {tabs[selectedIndex] && (
              <div>
                <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
                  {tabs[selectedIndex].title}
                </h2>

                {loading[tabs[selectedIndex].modelId] ? (
                  <div className="flex items-center justify-center h-64">
                    <div className="text-gray-500 dark:text-gray-400">Loading data...</div>
                  </div>
                ) : (
                  <DXGrid data={tabData[tabs[selectedIndex].modelId] || []} />
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default DynamicReport;