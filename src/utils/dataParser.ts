import Papa from 'papaparse';
import { ABTestData, ABTestResult } from '../types';

/**
 * Parse CSV data into AB Test format
 */
export function parseCSV(csvContent: string): ABTestData[] {
  const result = Papa.parse(csvContent, {
    header: true,
    skipEmptyLines: true,
    dynamicTyping: true,
  });

  if (result.errors.length > 0) {
    throw new Error(`CSV parsing error: ${result.errors[0].message}`);
  }

  const data = result.data as Record<string, unknown>[];

  return data.map((row, index) => {
    // Support multiple column name formats
    const variant =
      (row.variant as string) ||
      (row.Variant as string) ||
      (row.variation as string) ||
      (row.Variation as string) ||
      `Variant ${index + 1}`;

    const conversions =
      (row.conversions as number) ||
      (row.Conversions as number) ||
      (row.converts as number) ||
      0;

    const totalVisitors =
      (row.totalVisitors as number) ||
      (row.total_visitors as number) ||
      (row.visitors as number) ||
      (row.Visitors as number) ||
      (row.sessions as number) ||
      0;

    const revenue =
      (row.revenue as number) || (row.Revenue as number) || undefined;

    const conversionRate = totalVisitors > 0
      ? (conversions / totalVisitors) * 100
      : 0;

    const averageOrderValue =
      revenue && conversions > 0 ? revenue / conversions : undefined;

    return {
      variant,
      conversions,
      totalVisitors,
      conversionRate,
      revenue,
      averageOrderValue,
    };
  });
}

/**
 * Parse JSON data into AB Test format
 */
export function parseJSON(jsonContent: string): ABTestData[] {
  try {
    const data = JSON.parse(jsonContent);

    // Handle different JSON structures
    let variants: unknown[] = [];

    if (Array.isArray(data)) {
      variants = data;
    } else if (data.variants && Array.isArray(data.variants)) {
      variants = data.variants;
    } else if (data.data && Array.isArray(data.data)) {
      variants = data.data;
    } else {
      throw new Error('Unsupported JSON format');
    }

    return variants.map((item: any, index) => {
      const conversions = item.conversions || item.converts || 0;
      const totalVisitors =
        item.totalVisitors ||
        item.total_visitors ||
        item.visitors ||
        item.sessions ||
        0;

      const conversionRate = totalVisitors > 0
        ? (conversions / totalVisitors) * 100
        : 0;

      const revenue = item.revenue || undefined;
      const averageOrderValue =
        revenue && conversions > 0 ? revenue / conversions : undefined;

      return {
        variant: item.variant || item.name || `Variant ${index + 1}`,
        conversions,
        totalVisitors,
        conversionRate,
        revenue,
        averageOrderValue,
      };
    });
  } catch (error) {
    throw new Error(
      `JSON parsing error: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}

/**
 * Validate AB Test data
 */
export function validateABTestData(data: ABTestData[]): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (!data || data.length === 0) {
    errors.push('No data provided');
    return { valid: false, errors };
  }

  if (data.length < 2) {
    errors.push('At least 2 variants are required for A/B testing');
  }

  data.forEach((variant, index) => {
    if (!variant.variant) {
      errors.push(`Variant ${index + 1} is missing a name`);
    }
    if (variant.totalVisitors <= 0) {
      errors.push(`${variant.variant}: Total visitors must be greater than 0`);
    }
    if (variant.conversions < 0) {
      errors.push(`${variant.variant}: Conversions cannot be negative`);
    }
    if (variant.conversions > variant.totalVisitors) {
      errors.push(
        `${variant.variant}: Conversions cannot exceed total visitors`
      );
    }
  });

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Export data to CSV format
 */
export function exportToCSV(result: ABTestResult): string {
  const csvData = result.variants.map((v) => ({
    Variant: v.variant,
    Conversions: v.conversions,
    'Total Visitors': v.totalVisitors,
    'Conversion Rate (%)': v.conversionRate.toFixed(2),
    Revenue: v.revenue?.toFixed(2) || 'N/A',
    'Avg Order Value': v.averageOrderValue?.toFixed(2) || 'N/A',
  }));

  return Papa.unparse(csvData);
}

/**
 * Export data to JSON format
 */
export function exportToJSON(result: ABTestResult): string {
  return JSON.stringify(result, null, 2);
}

/**
 * Generate sample data for testing
 */
export function generateSampleData(): ABTestData[] {
  return [
    {
      variant: 'Control',
      conversions: 450,
      totalVisitors: 10000,
      conversionRate: 4.5,
      revenue: 22500,
      averageOrderValue: 50,
    },
    {
      variant: 'Variant A',
      conversions: 520,
      totalVisitors: 10000,
      conversionRate: 5.2,
      revenue: 27040,
      averageOrderValue: 52,
    },
    {
      variant: 'Variant B',
      conversions: 480,
      totalVisitors: 10000,
      conversionRate: 4.8,
      revenue: 24960,
      averageOrderValue: 52,
    },
  ];
}
