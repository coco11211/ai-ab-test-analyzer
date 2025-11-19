import { StatisticalAnalysis } from '../types';

interface StatisticsCardsProps {
  analysis: StatisticalAnalysis;
}

export default function StatisticsCards({ analysis }: StatisticsCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Winner Card */}
      <div className="card bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold text-gray-700">Winner</h3>
          <svg
            className="w-6 h-6 text-green-600"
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
        </div>
        <p className="text-2xl font-bold text-gray-900">{analysis.winner}</p>
        <p className="text-sm text-green-700 mt-1">
          {analysis.improvement > 0 ? '+' : ''}
          {analysis.improvement.toFixed(2)}% improvement
        </p>
      </div>

      {/* Confidence Level Card */}
      <div className="card bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold text-gray-700">
            Confidence Level
          </h3>
          <svg
            className="w-6 h-6 text-blue-600"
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
        <p className="text-2xl font-bold text-gray-900">
          {analysis.confidenceLevel.toFixed(2)}%
        </p>
        <p className="text-sm text-blue-700 mt-1">
          p-value: {analysis.pValue.toFixed(4)}
        </p>
      </div>

      {/* Statistical Significance Card */}
      <div
        className={`card bg-gradient-to-br ${
          analysis.statisticallySignificant
            ? 'from-purple-50 to-pink-50 border-2 border-purple-200'
            : 'from-yellow-50 to-orange-50 border-2 border-yellow-200'
        }`}
      >
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold text-gray-700">Significance</h3>
          <svg
            className={`w-6 h-6 ${
              analysis.statisticallySignificant
                ? 'text-purple-600'
                : 'text-yellow-600'
            }`}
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
        <p className="text-2xl font-bold text-gray-900">
          {analysis.statisticallySignificant ? 'Significant' : 'Inconclusive'}
        </p>
        <p
          className={`text-sm mt-1 ${
            analysis.statisticallySignificant
              ? 'text-purple-700'
              : 'text-yellow-700'
          }`}
        >
          {analysis.statisticallySignificant
            ? 'Results are reliable'
            : 'Need more data'}
        </p>
      </div>

      {/* Sample Size Card */}
      <div className="card bg-gradient-to-br from-gray-50 to-slate-50 border-2 border-gray-200">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold text-gray-700">Sample Size</h3>
          <svg
            className="w-6 h-6 text-gray-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
        </div>
        <p className="text-2xl font-bold text-gray-900">
          {analysis.sampleSize.toLocaleString()}
        </p>
        <p className="text-sm text-gray-600 mt-1">Total visitors</p>
      </div>
    </div>
  );
}
