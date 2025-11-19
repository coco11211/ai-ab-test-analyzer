import Anthropic from '@anthropic-ai/sdk';
import { ABTestData, StatisticalAnalysis } from '../types';

/**
 * Get AI-powered insights from Claude
 */
export async function getAIInsights(
  apiKey: string,
  variants: ABTestData[],
  analysis: StatisticalAnalysis
): Promise<string[]> {
  if (!apiKey) {
    throw new Error('Claude API key is required');
  }

  const anthropic = new Anthropic({
    apiKey,
    dangerouslyAllowBrowser: true, // For Electron app
  });

  const prompt = buildPrompt(variants, analysis);

  try {
    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const response = message.content[0];
    if (response.type === 'text') {
      return parseInsights(response.text);
    }

    return ['Unable to generate insights'];
  } catch (error) {
    console.error('Claude API error:', error);
    throw new Error(
      `Failed to get AI insights: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}

/**
 * Build the prompt for Claude
 */
function buildPrompt(
  variants: ABTestData[],
  analysis: StatisticalAnalysis
): string {
  const variantDetails = variants
    .map(
      (v) =>
        `- ${v.variant}: ${v.conversions} conversions out of ${v.totalVisitors} visitors (${v.conversionRate.toFixed(2)}% CR)${v.revenue ? `, $${v.revenue.toFixed(2)} revenue` : ''}`
    )
    .join('\n');

  return `You are an expert A/B testing analyst. Analyze the following A/B test results and provide actionable insights.

Test Results:
${variantDetails}

Statistical Analysis:
- Winner: ${analysis.winner}
- Improvement: ${analysis.improvement.toFixed(2)}%
- Confidence Level: ${analysis.confidenceLevel.toFixed(2)}%
- P-Value: ${analysis.pValue.toFixed(4)}
- Statistically Significant: ${analysis.statisticallySignificant ? 'Yes' : 'No'}
- Total Sample Size: ${analysis.sampleSize.toLocaleString()}

Please provide:
1. Key findings and interpretation of the results
2. Whether to implement the winning variant and why
3. Any concerns or caveats about the test
4. Recommendations for next steps
5. Suggestions for follow-up tests or optimizations

Format your response as a bulleted list with clear, actionable insights. Keep each point concise (1-2 sentences).`;
}

/**
 * Parse Claude's response into individual insights
 */
function parseInsights(response: string): string[] {
  // Split by bullet points or numbered lists
  const lines = response
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const insights: string[] = [];

  for (const line of lines) {
    // Remove bullet points, numbers, and other list markers
    const cleaned = line
      .replace(/^[\d]+\.\s*/, '') // Remove "1. "
      .replace(/^[-*•]\s*/, '') // Remove "- " or "* " or "• "
      .trim();

    if (cleaned.length > 10) {
      // Only add substantial content
      insights.push(cleaned);
    }
  }

  return insights.length > 0 ? insights : [response];
}

/**
 * Generate test recommendations using AI
 */
export async function generateTestRecommendations(
  apiKey: string,
  testHistory: ABTestData[][]
): Promise<string[]> {
  if (!apiKey) {
    throw new Error('Claude API key is required');
  }

  const anthropic = new Anthropic({
    apiKey,
    dangerouslyAllowBrowser: true,
  });

  const prompt = `Based on the following A/B test history, suggest 5 new test ideas to further optimize conversion rates:

Previous Tests:
${testHistory.map((test, i) => `Test ${i + 1}: ${test.map((v) => `${v.variant} (${v.conversionRate.toFixed(2)}% CR)`).join(', ')}`).join('\n')}

Provide creative, data-driven test ideas that could lead to significant improvements. Format as a bulleted list.`;

  try {
    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 512,
      messages: [{ role: 'user', content: prompt }],
    });

    const response = message.content[0];
    if (response.type === 'text') {
      return parseInsights(response.text);
    }

    return [];
  } catch (error) {
    console.error('Claude API error:', error);
    return [];
  }
}
