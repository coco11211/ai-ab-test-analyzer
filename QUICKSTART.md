# Quick Start Guide

Get up and running with AI AB Test Analyzer in 5 minutes!

## Installation

1. **Clone and Install**
```bash
git clone https://github.com/yourusername/ai-ab-test-analyzer.git
cd ai-ab-test-analyzer
npm install
```

2. **Start the App**
```bash
npm run dev
```

The app will open automatically on your Windows 11 machine.

## First Analysis

### Option 1: Use Sample Data

1. Click **"Use Sample Data"** button
2. View instant analysis with pre-loaded test results
3. Explore the interface and features

### Option 2: Upload Your Own Data

1. Click **"Select File (CSV or JSON)"**
2. Choose your data file
3. See results instantly

## Enable AI Insights

1. Get a free API key from [Anthropic Console](https://console.anthropic.com/)
2. Click **Settings** in the top navigation
3. Enter your API key
4. Click **Save Settings**
5. Return to results to see AI-powered insights

## Data Format

Your CSV should have these columns:
```csv
variant,conversions,totalVisitors,revenue
```

Or JSON:
```json
{
  "variants": [
    {
      "variant": "Control",
      "conversions": 450,
      "totalVisitors": 10000,
      "revenue": 22500
    }
  ]
}
```

## Export Results

Click any export button:
- **Export PDF**: Full report with charts
- **Export CSV**: Raw data
- **Export JSON**: Structured data

## Tips

- **Statistical Significance**: Look for the green "Significant" badge
- **Winner**: Highlighted in green in the results table
- **Recommendations**: Read carefully - they're data-driven
- **AI Insights**: Purple section with Claude's analysis
- **Sample Size**: Aim for at least 1000 visitors per variant

## Build for Production

Create a Windows installer:
```bash
npm run build
npm run package
```

Find the installer in the `release` folder.

## Need Help?

- Check [README.md](README.md) for full documentation
- See [examples/](examples/) for sample data files
- Report issues on [GitHub](https://github.com/yourusername/ai-ab-test-analyzer/issues)

## Next Steps

1. ✅ Run your first analysis
2. ✅ Export a PDF report
3. ✅ Configure AI insights
4. ✅ Build production installer
5. ✅ Share with your team

Happy testing! 🚀
