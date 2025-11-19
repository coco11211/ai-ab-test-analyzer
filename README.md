# AI AB Test Analyzer

A production-ready Windows 11 desktop application for analyzing A/B test results with AI-powered insights.

![AI AB Test Analyzer](assets/icon.svg)

## Features

- **Statistical Analysis**: Comprehensive A/B test analysis with confidence intervals, p-values, and statistical significance testing
- **AI-Powered Insights**: Integration with Claude AI for intelligent recommendations and actionable insights
- **Beautiful Visualizations**: Interactive charts and graphs powered by Recharts
- **Multiple Data Formats**: Import data from CSV and JSON files
- **Export Capabilities**: Export results to PDF, CSV, or JSON formats
- **Modern UI**: Windows 11-optimized interface with Tailwind CSS
- **Production-Ready**: Built with TypeScript, React, and Electron for reliability and performance

## Installation

### Prerequisites

- Windows 11
- Node.js 18+ and npm

### Quick Start

1. Clone the repository:
```bash
git clone https://github.com/yourusername/ai-ab-test-analyzer.git
cd ai-ab-test-analyzer
```

2. Install dependencies:
```bash
npm install
```

3. Run in development mode:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
npm run package
```

The installer will be created in the `release` directory.

## Usage

### 1. Upload Your Data

The app supports two data formats:

**CSV Format:**
```csv
variant,conversions,totalVisitors,revenue
Control,450,10000,22500
Variant A,520,10000,27040
Variant B,480,10000,24960
```

**JSON Format:**
```json
{
  "variants": [
    {
      "variant": "Control",
      "conversions": 450,
      "totalVisitors": 10000,
      "revenue": 22500
    },
    {
      "variant": "Variant A",
      "conversions": 520,
      "totalVisitors": 10000,
      "revenue": 27040
    }
  ]
}
```

### 2. Configure Claude AI (Optional)

To enable AI-powered insights:

1. Get an API key from [Anthropic Console](https://console.anthropic.com/)
2. Go to Settings in the app
3. Enter your Claude API key
4. Save settings

### 3. Analyze Results

The app automatically:
- Calculates conversion rates
- Determines statistical significance
- Identifies the winning variant
- Generates actionable recommendations
- Provides AI-powered insights (if API key is configured)

### 4. Export Results

Export your analysis in multiple formats:
- **PDF**: Full report with charts and insights
- **CSV**: Raw data for further analysis
- **JSON**: Structured data for integration

## Project Structure

```
ai-ab-test-analyzer/
├── electron/              # Electron main process
│   ├── main.ts           # Main application entry
│   └── preload.ts        # Preload script for IPC
├── src/                  # React application
│   ├── components/       # React components
│   │   ├── Header.tsx
│   │   ├── DataUpload.tsx
│   │   ├── ResultsView.tsx
│   │   ├── Settings.tsx
│   │   ├── ConversionChart.tsx
│   │   └── StatisticsCards.tsx
│   ├── utils/            # Utility functions
│   │   ├── statistics.ts # Statistical analysis
│   │   ├── dataParser.ts # Data parsing
│   │   ├── claudeAI.ts   # AI integration
│   │   └── export.ts     # Export functionality
│   ├── types/            # TypeScript types
│   ├── App.tsx           # Main app component
│   ├── main.tsx          # React entry point
│   └── index.css         # Global styles
├── assets/               # Application assets
└── package.json          # Project configuration
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run package` - Create Windows installer
- `npm run lint` - Run ESLint
- `npm run type-check` - Check TypeScript types

### Technology Stack

- **Electron**: Desktop application framework
- **React**: UI library
- **TypeScript**: Type-safe JavaScript
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Recharts**: Data visualization
- **Claude AI**: AI-powered insights
- **jsPDF**: PDF generation
- **PapaParse**: CSV parsing

## Statistical Methods

The app uses industry-standard statistical methods:

- **Z-test for proportions**: Compares conversion rates between variants
- **P-value calculation**: Determines statistical significance
- **Confidence intervals**: Provides range of likely true values
- **Sample size estimation**: Recommends optimal test duration
- **Lift calculation**: Measures percentage improvement

Default significance level: α = 0.05 (95% confidence)

## Configuration

Settings are stored locally in the application data directory:
- Windows: `%APPDATA%/ai-ab-test-analyzer/config.json`

### Configurable Options

- Claude API Key
- Default Confidence Level (90-99%)
- Theme (light/dark)

## Security

- API keys are stored locally and never transmitted except to Anthropic's API
- No data is sent to external servers (except Claude API when enabled)
- All file operations are sandboxed through Electron's security model

## Building for Production

### Windows Installer

```bash
npm run package
```

This creates an NSIS installer in the `release` directory with:
- Desktop shortcut
- Start menu entry
- Uninstaller
- Auto-update capability (when configured)

### Build Configuration

The build is configured in `package.json` under the `build` section:
- AppID: `com.aiabtest.analyzer`
- Target: Windows 64-bit
- Installer: NSIS
- Code signing: Optional (configure in electron-builder)

## Troubleshooting

### Common Issues

**Issue**: App won't start in development mode
- Solution: Ensure port 5173 is not in use
- Run: `npm run dev` again

**Issue**: AI insights not working
- Solution: Check your Claude API key in Settings
- Verify you have internet connection
- Check API key has sufficient credits

**Issue**: File upload fails
- Solution: Ensure CSV/JSON format matches expected structure
- Check file permissions
- Try sample data first

## Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions:
- GitHub Issues: [Report an issue](https://github.com/yourusername/ai-ab-test-analyzer/issues)
- Email: support@example.com

## Acknowledgments

- Built with [Electron](https://www.electronjs.org/)
- Powered by [Claude AI](https://www.anthropic.com/claude)
- Charts by [Recharts](https://recharts.org/)
- UI components with [Tailwind CSS](https://tailwindcss.com/)

## Version History

### v1.0.0 (2025-11-19)
- Initial release
- Full A/B test analysis
- Claude AI integration
- Windows 11 support
- Export to PDF, CSV, JSON
- Interactive charts and visualizations

---

Made with ❤️ for data-driven marketers and product managers
