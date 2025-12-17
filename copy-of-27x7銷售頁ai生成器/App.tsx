import React, { useState } from 'react';
import InputForm from './components/InputForm';
import LoadingScreen from './components/LoadingScreen';
import GeneratedPage from './components/GeneratedPage';
import { AppState, LandingPageData } from './types';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('input');
  const [data, setData] = useState<LandingPageData | null>(null);

  const handleFormSubmit = (formData: LandingPageData) => {
    setData(formData);
    setAppState('processing');
    
    // Simulate AI processing time
    setTimeout(() => {
      setAppState('preview');
    }, 4000);
  };

  const handleEdit = () => {
    setAppState('input');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {appState === 'input' && (
        <InputForm onSubmit={handleFormSubmit} />
      )}
      
      {appState === 'processing' && (
        <LoadingScreen />
      )}
      
      {appState === 'preview' && data && (
        <GeneratedPage data={data} onEdit={handleEdit} />
      )}
    </div>
  );
};

export default App;