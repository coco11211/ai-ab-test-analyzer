import { ABTestResult, StatisticalAnalysis } from '../types';
import { exportToPDF } from '../utils/export';
import { exportToCSV, exportToJSON } from '../utils/dataParser';
import ConversionChart from './ConversionChart';
import StatisticsCards from './StatisticsCards';

interface ResultsViewProps {
  result: ABTestResult;
  analysis: StatisticalAnalysis;
  aiInsights: string[];
  isLoadingAI: boolean;
  onNewTest: () => void;
}

export default function ResultsView({
  result,
  analysis,
  aiInsights,
  isLoadingAI,
  onNewTest,
}: ResultsViewProps) {
  const handleExport = async (format: 'csv' | 'json' | 'pdf') => {
    if (!window.electronAPI) return;

    try {
      let content: string | Blob;
      let fileName: string;
      let fileType: string;

      if (format === 'csv') {
        content = exportToCSV(result);
        fileName = 'ab-test-results.csv';
        fileType = 'csv';
      } else if (format === 'json') {
        content = exportToJSON(result);
        fileName = 'ab-test-results.json';
        fileType = 'json';
      } else {
        const blob = exportToPDF(result, analysis, aiInsights);
        const arrayBuffer = await blob.arrayBuffer();
        content = Buffer.from(arrayBuffer).toString('base64');
        fileName = 'ab-test-report.pdf';
        fileType = 'pdf';
      }

      await window.electronAPI.saveFile({
        content: content.toString(),
        fileName,
        fileType,
      });
    } catch (error) {
      console.error('Export failed:', error);
      alert('Failed to export file');
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="card">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Test Results
            </h2>
            <p className="text-gray-600">
              {result.startDate} to {result.endDate}
            </p>
          </div>
          <div className="flex space-x-3">
            <button onClick={() => handleExport('csv')} className="btn btn-secondary">
              Export CSV
            </button>
            <button onClick={() => handleExport('json')} className="btn btn-secondary">
              Export JSON
            </button>
            <button onClick={() => handleExport('pdf')} className="btn btn-primary">
              Export PDF
            </button>
            <button onClick={onNewTest} className="btn btn-secondary">
              New Test
            </button>
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <StatisticsCards analysis={analysis} />

      {/* Chart */}
      <div className="card">
        <h3 className="text-xl font-bold text-gray-900 mb-6">
          Conversion Rate Comparison
        </h3>
        <ConversionChart variants={result.variants} />
      </div>

      {/* Detailed Results Table */}
      <div className="card">
        <h3 className="text-xl font-bold text-gray-900 mb-6">
          Detailed Results
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Variant
                </th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">
                  Visitors
                </th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">
                  Conversions
                </th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">
                  Conv. Rate
                </th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">
                  Revenue
                </th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">
                  Avg Order Value
                </th>
              </tr>
            </thead>
            <tbody>
              {result.variants.map((variant) => (
                <tr
                  key={variant.variant}
                  className={`border-b border-gray-100 ${
                    variant.variant === analysis.winner
                      ? 'bg-green-50'
                      : ''
                  }`}
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center">
                      <span className="font-medium text-gray-900">
                        {variant.variant}
                      </span>
                      {variant.variant === analysis.winner && (
                        <span className="ml-2 px-2 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded">
                          WINNER
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="text-right py-3 px-4 text-gray-700">
                    {variant.totalVisitors.toLocaleString()}
                  </td>
                  <td className="text-right py-3 px-4 text-gray-700">
                    {variant.conversions.toLocaleString()}
                  </td>
                  <td className="text-right py-3 px-4 font-semibold text-gray-900">
                    {variant.conversionRate.toFixed(2)}%
                  </td>
                  <td className="text-right py-3 px-4 text-gray-700">
                    {variant.revenue
                      ? `$${variant.revenue.toFixed(2)}`
                      : 'N/A'}
                  </td>
                  <td className="text-right py-3 px-4 text-gray-700">
                    {variant.averageOrderValue
                      ? `$${variant.averageOrderValue.toFixed(2)}`
                      : 'N/A'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recommendations */}
      <div className="card">
        <h3 className="text-xl font-bold text-gray-900 mb-4">
          Statistical Recommendations
        </h3>
        <ul className="space-y-3">
          {analysis.recommendations.map((rec, index) => (
            <li key={index} className="flex items-start">
              <svg
                className="h-6 w-6 text-primary-500 mr-3 flex-shrink-0 mt-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-gray-700">{rec}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* AI Insights */}
      {aiInsights.length > 0 && (
        <div className="card bg-gradient-to-br from-purple-50 to-blue-50 border-2 border-purple-200">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center mr-3">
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
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900">
              AI-Powered Insights
            </h3>
          </div>

          {isLoadingAI ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
              <span className="ml-4 text-gray-600">
                Analyzing your results with Claude AI...
              </span>
            </div>
          ) : (
            <ul className="space-y-3">
              {aiInsights.map((insight, index) => (
                <li key={index} className="flex items-start">
                  <svg
                    className="h-6 w-6 text-purple-600 mr-3 flex-shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                  <span className="text-gray-800">{insight}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
