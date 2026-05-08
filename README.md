# DeAmier AuRex Trading Platform

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.1+-blue.svg)

## Overview

DeAmier AuRex is a comprehensive wealth management and algorithmic trading platform built with modern technologies. It provides a robust foundation for managing portfolios, executing trades, and analyzing market data.

## Features

- 📊 **Portfolio Management** - Track and manage multiple investment portfolios
- 📈 **Algorithmic Trading** - Build and deploy custom trading strategies
- 💰 **Risk Management** - Advanced position sizing and risk controls
- 🔐 **Security** - Enterprise-grade security with Helmet and validation
- 🐳 **Docker Support** - Easy deployment and development with Docker
- 🧪 **Comprehensive Testing** - Jest testing suite with high coverage
- 📝 **TypeScript** - Full type safety and IDE support
- 🗄️ **PostgreSQL** - Reliable data persistence

## Tech Stack

**Backend:**
- Node.js with Express.js
- TypeScript for type safety
- PostgreSQL for data storage
- Jest for testing

**DevOps:**
- Docker & Docker Compose
- ESLint for code quality
- Prettier for code formatting

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Docker & Docker Compose (optional)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/palice85-code/DeAmier-AuRex-Trading-Platform.git
cd DeAmier-AuRex-Trading-Platform
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Start development server:
```bash
npm run dev
```

### Using Docker

```bash
docker-compose up
```

The API will be available at `http://localhost:3000`

## API Endpoints

### Health Check
```http
GET /health
```

### Platform Status
```http
GET /api/v1/status
```

## Development

### Available Scripts

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Lint code
npm run lint

# Format code
npm run format
```

## Project Structure

```
.
├── src/
│   ├── index.ts           # Main application entry point
│   └── __tests__/         # Test files
├── dist/                  # Compiled JavaScript
├── Dockerfile             # Docker container definition
├── docker-compose.yml     # Multi-container Docker setup
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── jest.config.js         # Jest testing configuration
└── README.md              # This file
```

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

## Support

For issues, questions, or suggestions, please open an [issue](https://github.com/palice85-code/DeAmier-AuRex-Trading-Platform/issues) on GitHub.

---

**DeAmier AuRex Trading Platform** - Empowering intelligent wealth management 🚀
