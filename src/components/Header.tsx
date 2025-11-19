interface HeaderProps {
  currentView: 'upload' | 'results' | 'settings';
  onViewChange: (view: 'upload' | 'results' | 'settings') => void;
  hasData: boolean;
}

export default function Header({ currentView, onViewChange, hasData }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-6 py-4 max-w-7xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                AI AB Test Analyzer
              </h1>
              <p className="text-xs text-gray-500">
                Data-driven insights for your A/B tests
              </p>
            </div>
          </div>

          <nav className="flex space-x-2">
            <button
              onClick={() => onViewChange('upload')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                currentView === 'upload'
                  ? 'bg-primary-100 text-primary-700'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Upload Data
            </button>
            <button
              onClick={() => onViewChange('results')}
              disabled={!hasData}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                currentView === 'results'
                  ? 'bg-primary-100 text-primary-700'
                  : hasData
                  ? 'text-gray-600 hover:bg-gray-100'
                  : 'text-gray-400 cursor-not-allowed'
              }`}
            >
              Results
            </button>
            <button
              onClick={() => onViewChange('settings')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                currentView === 'settings'
                  ? 'bg-primary-100 text-primary-700'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Settings
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
