import { useState, useEffect } from 'react';
import DataUpload from './components/DataUpload';
import ResultsView from './components/ResultsView';
import Settings from './components/Settings';
import Header from './components/Header';
import { ABTestData, ABTestResult, StatisticalAnalysis, AppConfig } from './types';
import { analyzeABTest } from './utils/statistics';
import { getAIInsights } from './utils/claudeAI';
import { format } from 'date-fns';

function App() {
  const [currentView, setCurrentView] = useState<'upload' | 'results' | 'settings'>('upload');
  const [testData, setTestData] = useState<ABTestData[] | null>(null);
  const [analysis, setAnalysis] = useState<StatisticalAnalysis | null>(null);
  const [aiInsights, setAiInsights] = useState<string[]>([]);
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [config, setConfig] = useState<AppConfig>({
    claudeApiKey: '',
    defaultConfidenceLevel: 95,
    theme: 'light',
  });

  // Load config on mount
  useEffect(() => {
    loadConfig();
  }, []);

  const loadConfig = async () => {
    if (window.electronAPI) {
      const result = await window.electronAPI.loadConfig();
      if (result.success && result.config) {
        try {
          const savedConfig = JSON.parse(result.config);
          setConfig(savedConfig);
        } catch (error) {
          console.error('Failed to parse config:', error);
        }
      }
    }
  };

  const saveConfig = async (newConfig: AppConfig) => {
    setConfig(newConfig);
    if (window.electronAPI) {
      await window.electronAPI.saveConfig(JSON.stringify(newConfig));
    }
  };

  const handleDataUploaded = async (data: ABTestData[]) => {
    setTestData(data);

    // Perform statistical analysis
    const analysisResult = analyzeABTest(data);
    setAnalysis(analysisResult);

    // Get AI insights if API key is configured
    if (config.claudeApiKey) {
      setIsLoadingAI(true);
      try {
        const insights = await getAIInsights(config.claudeApiKey, data, analysisResult);
        setAiInsights(insights);
      } catch (error) {
        console.error('Failed to get AI insights:', error);
        setAiInsights(['Failed to get AI insights. Please check your API key in settings.']);
      } finally {
        setIsLoadingAI(false);
      }
    }

    setCurrentView('results');
  };

  const handleNewTest = () => {
    setTestData(null);
    setAnalysis(null);
    setAiInsights([]);
    setCurrentView('upload');
  };

  const getCurrentTestResult = (): ABTestResult | null => {
    if (!testData || !analysis) return null;

    return {
      testName: 'A/B Test Analysis',
      startDate: format(new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), 'yyyy-MM-dd'),
      endDate: format(new Date(), 'yyyy-MM-dd'),
      variants: testData,
      winner: analysis.winner,
      confidenceLevel: analysis.confidenceLevel,
      statisticalSignificance: analysis.statisticallySignificant,
      pValue: analysis.pValue,
      recommendations: analysis.recommendations,
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <Header
        currentView={currentView}
        onViewChange={setCurrentView}
        hasData={testData !== null}
      />

      <main className="container mx-auto px-6 py-8 max-w-7xl">
        {currentView === 'upload' && (
          <DataUpload onDataUploaded={handleDataUploaded} />
        )}

        {currentView === 'results' && analysis && testData && (
          <ResultsView
            result={getCurrentTestResult()!}
            analysis={analysis}
            aiInsights={aiInsights}
            isLoadingAI={isLoadingAI}
            onNewTest={handleNewTest}
          />
        )}

        {currentView === 'settings' && (
          <Settings config={config} onSave={saveConfig} />
        )}
      </main>

      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-3 px-6">
        <div className="container mx-auto max-w-7xl flex justify-between items-center">
          <p className="text-sm text-gray-600">
            AI AB Test Analyzer v1.0.0
          </p>
          <p className="text-xs text-gray-500">
            Powered by Claude AI &amp; Statistical Analysis
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
