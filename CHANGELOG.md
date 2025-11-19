# Changelog

All notable changes to AI AB Test Analyzer will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-11-19

### Added
- Initial release of AI AB Test Analyzer
- Statistical A/B test analysis with Z-test for proportions
- P-value and confidence level calculations
- Statistical significance testing
- Sample size recommendations
- Claude AI integration for intelligent insights
- Interactive data visualizations with Recharts
- CSV and JSON data import
- PDF, CSV, and JSON export functionality
- Modern Windows 11-optimized UI
- Settings management with persistent storage
- Application icons and branding
- Comprehensive documentation
- Error handling and logging system
- TypeScript type safety throughout
- Electron-based desktop application
- React-based UI with Tailwind CSS

### Features
- **Data Upload**: Support for CSV and JSON file formats
- **Statistical Analysis**:
  - Automatic conversion rate calculation
  - Winner identification
  - Confidence interval computation
  - Statistical significance testing (α = 0.05)
  - Sample size estimation
- **AI Insights**: Optional Claude AI integration for recommendations
- **Visualizations**:
  - Conversion rate bar charts
  - Visitors vs conversions line charts
  - Statistics cards with key metrics
- **Export Options**:
  - PDF reports with full analysis
  - CSV data export
  - JSON structured export
- **Settings**:
  - Claude API key configuration
  - Configurable confidence levels (90-99%)
  - Persistent local storage

### Technical Stack
- Electron 28.x
- React 18.x
- TypeScript 5.x
- Vite 5.x
- Tailwind CSS 3.x
- Recharts 2.x
- Claude AI SDK
- jsPDF for PDF generation
- PapaParse for CSV parsing

### Security
- Secure API key storage
- No external data transmission (except Claude API)
- Sandboxed file operations
- Context isolation in Electron

### Documentation
- Comprehensive README with usage instructions
- Contributing guidelines
- MIT License
- Changelog
- Example data formats
- API documentation in code comments

### Known Limitations
- Windows 11 only (initial release)
- Requires Node.js 18+ for development
- Claude AI features require API key and internet connection

## [Unreleased]

### Planned Features
- Multi-variate testing support (MVT)
- Historical test tracking and comparison
- Dark mode theme
- Bayesian analysis option
- Integration with Google Analytics
- Automated test scheduling
- Team collaboration features
- Cloud backup for test results
- Mobile companion app
- macOS and Linux support

---

For more information about changes, see the [GitHub releases page](https://github.com/yourusername/ai-ab-test-analyzer/releases).
