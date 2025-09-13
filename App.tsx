import React, { useState, useEffect } from 'react';
import { AppProvider, useAppContext } from './contexts/AppContext';
import Header from './components/Header';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import EbookFeed from './components/EbookFeed';
import Profile from './components/Profile';
import Sidebar from './components/Sidebar';
import MyDownloads from './components/MyDownloads';

const AppContent: React.FC = () => {
  const { user } = useAppContext();
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      setHash(window.location.hash);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);
  
  const renderContent = () => {
    if (!user) {
      return <Login />;
    }
    
    if (hash === '#/profile') {
        return <Profile />;
    }

    if (user.role === 'admin') {
      return <AdminDashboard />;
    }
    
    if (hash === '#/my-downloads') {
      return (
        <div className="flex">
          <Sidebar />
          <div className="flex-grow">
            <MyDownloads />
          </div>
        </div>
      );
    }

    // Default view for logged-in users is the EbookFeed
    return (
      <div className="flex">
        <Sidebar />
        <div className="flex-grow">
          <EbookFeed />
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
