export interface ABTestData {
  variant: string;
  conversions: number;
  totalVisitors: number;
  conversionRate: number;
  revenue?: number;
  averageOrderValue?: number;
}

export interface ABTestResult {
  testName: string;
  startDate: string;
  endDate: string;
  variants: ABTestData[];
  winner?: string;
  confidenceLevel?: number;
  statisticalSignificance?: boolean;
  pValue?: number;
  recommendations?: string[];
}

export interface StatisticalAnalysis {
  variants: ABTestData[];
  winner: string | null;
  confidenceLevel: number;
  pValue: number;
  statisticallySignificant: boolean;
  improvement: number;
  sampleSize: number;
  recommendations: string[];
}

export interface AppConfig {
  claudeApiKey: string;
  defaultConfidenceLevel: number;
  theme: 'light' | 'dark';
}

export interface ElectronAPI {
  selectFile: () => Promise<{
    success: boolean;
    filePath?: string;
    content?: string;
    fileName?: string;
  }>;
  saveFile: (data: {
    content: string;
    fileName: string;
    fileType: string;
  }) => Promise<{ success: boolean; filePath?: string }>;
  saveConfig: (config: string) => Promise<{ success: boolean; error?: string }>;
  loadConfig: () => Promise<{ success: boolean; config?: string; error?: string }>;
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}

export interface ChartDataPoint {
  name: string;
  value: number;
  conversionRate?: number;
}
