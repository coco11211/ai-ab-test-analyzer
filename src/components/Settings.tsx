import { useState } from 'react';
import { AppConfig } from '../types';

interface SettingsProps {
  config: AppConfig;
  onSave: (config: AppConfig) => void;
}

export default function Settings({ config, onSave }: SettingsProps) {
  const [apiKey, setApiKey] = useState(config.claudeApiKey);
  const [confidenceLevel, setConfidenceLevel] = useState(
    config.defaultConfidenceLevel
  );
  const [showApiKey, setShowApiKey] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    onSave({
      ...config,
      claudeApiKey: apiKey,
      defaultConfidenceLevel: confidenceLevel,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Settings</h2>

        <div className="space-y-6">
          {/* Claude API Key */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Claude API Key
            </label>
            <p className="text-sm text-gray-600 mb-3">
              Enter your Anthropic Claude API key to enable AI-powered insights.
              You can get an API key from{' '}
              <a
                href="https://console.anthropic.com/"
                className="text-primary-600 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                console.anthropic.com
              </a>
            </p>
            <div className="relative">
              <input
                type={showApiKey ? 'text' : 'password'}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="sk-ant-..."
                className="input pr-24"
              />
              <button
                onClick={() => setShowApiKey(!showApiKey)}
                className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1 text-sm text-gray-600 hover:text-gray-900"
              >
                {showApiKey ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          {/* Confidence Level */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Default Confidence Level
            </label>
            <p className="text-sm text-gray-600 mb-3">
              Set the default confidence level for statistical significance tests.
            </p>
            <div className="flex items-center space-x-4">
              <input
                type="range"
                min="90"
                max="99"
                value={confidenceLevel}
                onChange={(e) => setConfidenceLevel(Number(e.target.value))}
                className="flex-1"
              />
              <span className="text-lg font-semibold text-gray-900 w-16">
                {confidenceLevel}%
              </span>
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>90%</span>
              <span>95%</span>
              <span>99%</span>
            </div>
          </div>

          {/* Info Box */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex">
              <svg
                className="h-5 w-5 text-blue-400 mr-3"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
              <div className="text-sm text-blue-800">
                <p className="font-semibold mb-1">About AI Insights</p>
                <p>
                  When you provide a Claude API key, the app will automatically
                  analyze your A/B test results and provide actionable insights,
                  recommendations, and strategic guidance powered by Claude AI.
                </p>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-200">
            <div>
              {saved && (
                <span className="text-green-600 text-sm font-medium flex items-center">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Settings saved successfully!
                </span>
              )}
            </div>
            <button onClick={handleSave} className="btn btn-primary">
              Save Settings
            </button>
          </div>

          {/* App Info */}
          <div className="pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Application Information
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Version:</span>
                <span className="font-medium text-gray-900">1.0.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Platform:</span>
                <span className="font-medium text-gray-900">
                  Windows 11
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Framework:</span>
                <span className="font-medium text-gray-900">
                  Electron + React
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
