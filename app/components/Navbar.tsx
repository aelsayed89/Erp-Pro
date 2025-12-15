"use client";

import Accordion from "devextreme-react/accordion";
import { useUser } from "../context/UserContext";
import { useRouter } from "next/navigation";
import { useMemo, useState, useEffect } from "react";


export default function Navbar() {
  const { user, menu, logout } = useUser();
  const router = useRouter();
  const [isExpanded, setIsExpanded] = useState(true);

  useEffect(() => {
    // Dispatch custom event when navbar width changes
    window.dispatchEvent(new CustomEvent('navbarResize'));
  }, [isExpanded]);

  // Organize menu items into parent-child structure
  const organizedMenu = useMemo(() => {
    const parentItems = menu.filter(item => item.ParentID === 0);
    
    return parentItems.map(parent => ({
      ...parent,
      children: menu.filter(child => child.ParentID === parent.ModelID)
    }));
  }, [menu]);
  console.log("Organized Menu:", menu);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const renderItem = (item: any) => {
    return (
      <div>
        <div className="font-semibold text-gray-800 dark:text-white">
          {item.ModelName}
        </div>
        {item.children && item.children.length > 0 && (
          <div className="ml-4 mt-2">
            {item.children.map((child: any, index: number) => (
              <div 
                key={`${child.ModelID}-${index}`}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded cursor-pointer"
                onClick={() => {
                  // Dispatch event to open tab
                  window.dispatchEvent(new CustomEvent('openTab', {
                    detail: {
                      modelId: child.ModelID,
                      modelName: child.ModelName
                    }
                  }));
                }}
              >
                {child.ModelName}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  if (!user) return null;

  return ( 
    <div className={`fixed left-0 top-0 h-full bg-white dark:bg-gray-800 shadow-lg overflow-y-auto transition-all duration-300 ${isExpanded ? 'w-[314px]' : 'w-16'}`}>
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
        {isExpanded && <h2 className="text-lg font-bold text-gray-800 dark:text-white">Menu</h2>}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors ml-auto"
        >
          <svg
            className="w-5 h-5 text-gray-800 dark:text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isExpanded ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
            )}
          </svg>
        </button>
      </div>
      {isExpanded && (
        <>
          <div className="p-4">
            <Accordion 
              dataSource={organizedMenu}
              itemTitleRender={(item) => item.ModelName}
              itemRender={renderItem}
              collapsible={true}
              multiple={true}
            //   selectedItems={[]}
              animationDuration={300}
              deferRendering={false}
              
            >

            </Accordion>
          </div>
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="mb-4 flex items-center space-x-3">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-lg">
                  {user?.Name?.charAt(0).toUpperCase() || 'U'}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 dark:text-white truncate">{user?.Name || 'User'}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400 truncate">{user?.Username || ''}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Logout
            </button>
          </div>
        </>
      )}
      {!isExpanded && (
        <div className="p-2 flex flex-col items-center space-y-4 mt-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-lg">
            {user?.Name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <button
            onClick={handleLogout}
            className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
            title="Logout"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      )}
    </div>
     );
}
