import { ABTestData, StatisticalAnalysis } from '../types';

/**
 * Calculate Z-score for two proportions
 */
function calculateZScore(p1: number, p2: number, n1: number, n2: number): number {
  const p = (p1 * n1 + p2 * n2) / (n1 + n2);
  const se = Math.sqrt(p * (1 - p) * (1 / n1 + 1 / n2));
  return (p1 - p2) / se;
}

/**
 * Calculate p-value from Z-score (two-tailed test)
 */
function calculatePValue(zScore: number): number {
  const z = Math.abs(zScore);
  // Approximation of the cumulative distribution function
  const t = 1 / (1 + 0.2316419 * z);
  const d = 0.3989423 * Math.exp(-z * z / 2);
  const p =
    d *
    t *
    (0.3193815 +
      t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return 2 * p; // Two-tailed test
}

/**
 * Calculate confidence level from p-value
 */
function calculateConfidenceLevel(pValue: number): number {
  return (1 - pValue) * 100;
}

/**
 * Perform statistical analysis on A/B test data
 */
export function analyzeABTest(variants: ABTestData[]): StatisticalAnalysis {
  if (variants.length < 2) {
    throw new Error('At least 2 variants are required for analysis');
  }

  // Find the variant with the highest conversion rate
  const sortedVariants = [...variants].sort(
    (a, b) => b.conversionRate - a.conversionRate
  );
  const winner = sortedVariants[0];
  const runnerUp = sortedVariants[1];

  // Calculate statistical significance
  const zScore = calculateZScore(
    winner.conversionRate / 100,
    runnerUp.conversionRate / 100,
    winner.totalVisitors,
    runnerUp.totalVisitors
  );

  const pValue = calculatePValue(zScore);
  const confidenceLevel = calculateConfidenceLevel(pValue);
  const statisticallySignificant = pValue < 0.05; // 95% confidence level
  const improvement =
    ((winner.conversionRate - runnerUp.conversionRate) / runnerUp.conversionRate) *
    100;

  // Calculate total sample size
  const sampleSize = variants.reduce((sum, v) => sum + v.totalVisitors, 0);

  // Generate recommendations
  const recommendations = generateRecommendations(
    variants,
    winner,
    statisticallySignificant,
    improvement,
    sampleSize
  );

  return {
    variants,
    winner: winner.variant,
    confidenceLevel,
    pValue,
    statisticallySignificant,
    improvement,
    sampleSize,
    recommendations,
  };
}

/**
 * Generate recommendations based on the analysis
 */
function generateRecommendations(
  variants: ABTestData[],
  winner: ABTestData,
  statisticallySignificant: boolean,
  improvement: number,
  sampleSize: number
): string[] {
  const recommendations: string[] = [];

  if (statisticallySignificant) {
    recommendations.push(
      `✓ The test results are statistically significant. ${winner.variant} is the clear winner with ${improvement.toFixed(2)}% improvement.`
    );
    recommendations.push(
      `Recommended action: Implement ${winner.variant} to all users for maximum conversions.`
    );
  } else {
    recommendations.push(
      `⚠ The test results are not statistically significant. More data is needed before making a decision.`
    );
    const requiredSampleSize = calculateRequiredSampleSize(
      winner.conversionRate,
      variants[1].conversionRate
    );
    recommendations.push(
      `Recommended sample size: ~${requiredSampleSize.toLocaleString()} visitors per variant.`
    );
  }

  if (sampleSize < 1000) {
    recommendations.push(
      `⚠ Sample size is relatively small (${sampleSize} total visitors). Consider running the test longer for more reliable results.`
    );
  }

  // Check for conversion rate variance
  const rates = variants.map((v) => v.conversionRate);
  const variance =
    rates.reduce((sum, rate) => sum + Math.pow(rate - winner.conversionRate, 2), 0) /
    rates.length;

  if (variance < 0.1) {
    recommendations.push(
      `The variants show very similar performance. Consider testing more distinct variations.`
    );
  }

  // Revenue recommendations (if available)
  if (variants.every((v) => v.revenue !== undefined)) {
    const revenueWinner = variants.reduce((max, v) =>
      (v.revenue || 0) > (max.revenue || 0) ? v : max
    );
    if (revenueWinner.variant !== winner.variant) {
      recommendations.push(
        `⚠ Note: ${revenueWinner.variant} has the highest revenue despite ${winner.variant} having the highest conversion rate. Consider your primary metric.`
      );
    }
  }

  return recommendations;
}

/**
 * Calculate required sample size for statistical significance
 */
function calculateRequiredSampleSize(p1: number, p2: number): number {
  const alpha = 0.05; // Significance level
  const beta = 0.2; // Power = 80%
  const zAlpha = 1.96; // Z-score for 95% confidence
  const zBeta = 0.84; // Z-score for 80% power

  const pAvg = (p1 + p2) / 200; // Convert from percentage
  const effect = Math.abs(p1 - p2) / 100;

  if (effect === 0) return 10000; // Default for no difference

  const n =
    (2 * pAvg * (1 - pAvg) * Math.pow(zAlpha + zBeta, 2)) / Math.pow(effect, 2);

  return Math.ceil(n);
}

/**
 * Calculate lift (improvement) percentage
 */
export function calculateLift(
  controlRate: number,
  variantRate: number
): number {
  if (controlRate === 0) return 0;
  return ((variantRate - controlRate) / controlRate) * 100;
}

/**
 * Calculate standard error
 */
export function calculateStandardError(
  conversions: number,
  total: number
): number {
  const p = conversions / total;
  return Math.sqrt((p * (1 - p)) / total);
}

/**
 * Calculate confidence interval
 */
export function calculateConfidenceInterval(
  conversions: number,
  total: number,
  confidence: number = 0.95
): { lower: number; upper: number } {
  const p = conversions / total;
  const z = confidence === 0.95 ? 1.96 : 2.576; // 95% or 99%
  const se = calculateStandardError(conversions, total);

  return {
    lower: Math.max(0, p - z * se) * 100,
    upper: Math.min(1, p + z * se) * 100,
  };
}
