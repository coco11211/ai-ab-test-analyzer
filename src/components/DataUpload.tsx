import { useState } from 'react';
import { ABTestData } from '../types';
import { parseCSV, parseJSON, validateABTestData, generateSampleData } from '../utils/dataParser';

interface DataUploadProps {
  onDataUploaded: (data: ABTestData[]) => void;
}

export default function DataUpload({ onDataUploaded }: DataUploadProps) {
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const handleFileSelect = async () => {
    setError('');
    setIsLoading(true);

    try {
      if (!window.electronAPI) {
        throw new Error('Electron API not available');
      }

      const result = await window.electronAPI.selectFile();

      if (result.success && result.content) {
        const fileExt = result.fileName?.toLowerCase().split('.').pop();
        let data: ABTestData[];

        if (fileExt === 'csv') {
          data = parseCSV(result.content);
        } else if (fileExt === 'json') {
          data = parseJSON(result.content);
        } else {
          throw new Error('Unsupported file format. Please use CSV or JSON.');
        }

        const validation = validateABTestData(data);
        if (!validation.valid) {
          throw new Error(validation.errors.join('\n'));
        }

        onDataUploaded(data);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load file');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUseSampleData = () => {
    const sampleData = generateSampleData();
    onDataUploaded(sampleData);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="card">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            Upload Your A/B Test Data
          </h2>
          <p className="text-gray-600">
            Import your test results from CSV or JSON files to get AI-powered insights
          </p>
        </div>

        <div className="space-y-6">
          {/* Upload Button */}
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-primary-400 transition-colors">
            <svg
              className="mx-auto h-16 w-16 text-gray-400 mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>

            <button
              onClick={handleFileSelect}
              disabled={isLoading}
              className="btn btn-primary text-lg px-8 py-3 mb-4"
            >
              {isLoading ? 'Loading...' : 'Select File (CSV or JSON)'}
            </button>

            <p className="text-sm text-gray-500">
              or drag and drop your file here
            </p>
          </div>

          {/* Sample Data Button */}
          <div className="text-center">
            <p className="text-gray-600 mb-3">Don't have data ready?</p>
            <button
              onClick={handleUseSampleData}
              className="btn btn-secondary"
            >
              Use Sample Data
            </button>
          </div>

          {/* Error Display */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex">
                <svg
                  className="h-5 w-5 text-red-400 mr-3"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
                <div>
                  <h3 className="text-sm font-medium text-red-800">Error</h3>
                  <pre className="mt-1 text-sm text-red-700 whitespace-pre-wrap">
                    {error}
                  </pre>
                </div>
              </div>
            </div>
          )}

          {/* Data Format Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-3">
              Expected Data Format
            </h3>
            <div className="space-y-3 text-sm text-blue-800">
              <div>
                <p className="font-medium mb-1">CSV Format:</p>
                <pre className="bg-white rounded p-3 overflow-x-auto text-xs">
{`variant,conversions,totalVisitors,revenue
Control,450,10000,22500
Variant A,520,10000,27040`}
                </pre>
              </div>
              <div>
                <p className="font-medium mb-1">JSON Format:</p>
                <pre className="bg-white rounded p-3 overflow-x-auto text-xs">
{`{
  "variants": [
    {
      "variant": "Control",
      "conversions": 450,
      "totalVisitors": 10000,
      "revenue": 22500
    }
  ]
}`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
