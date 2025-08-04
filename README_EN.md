# OS Boot Simulator

[English](./README_EN.md) | [中文](./README.md)

An interactive learning tool for operating system boot processes built with Ionic + Vue 3 + TypeScript.

## 🚀 Overview

OS Boot Simulator is an educational web application designed to help users understand the computer operating system boot process. Through a graphical interface and interactive demonstrations, users can explore every step from pressing the power button to a fully booted system.

## ✨ Core Features

### 1. Interactive Boot Process Visualization
- 📊 Step-by-step visualization of the full OS boot process
- ⚡ Real-time progress tracking and status display
- 🎮 Manual control and auto-run modes
- 📝 Detailed phase descriptions and technical insights

### 2. Troubleshooting Practice
- 🔧 Simulate common boot failure scenarios
- 💻 Virtual BIOS settings interface
- 🖥️ Simulated command-line environment
- 🎯 Interactive problem-solving exercises

## 🛠️ Tech Stack

- Frontend Framework: Vue 3 + Composition API
- UI Library: Ionic Framework
- Language: TypeScript
- Build Tool: Vite
- Styling: CSS3 + custom animations
- Mobile: Capacitor (iOS/Android support)

## 📦 Installation & Usage

### Prerequisites
- Node.js 16.0 or higher
- npm or yarn

### Install dependencies
```bash
npm install
```

### Run in development mode
```bash
npm run dev
```

### Build for production
```bash
npm run build
```

### Run tests
```bash
# Unit tests
npm run test:unit

# End-to-end tests
npm run test:e2e
```

## 🎯 User Guide

### Boot Process Simulator
1. Visit the home page and click "Interactive Boot Process"
2. Use the control panel buttons to manage the simulation:
   - Auto Run: Automatically execute the full boot sequence
   - Pause/Resume: Control auto-run pause and resume
   - Stop: Halt the current execution
   - Reset: Reset to the initial state
   - Previous/Next: Manually step through the process

### Troubleshooting Practice
1. Visit the home page and click "Troubleshooting Practice"
2. Select a failure scenario to practice
3. Observe the symptoms and simulated screen
4. Use the virtual BIOS or command-line tools as needed
5. Choose the correct solution and review the outcome

## 📚 Boot Phases

1. Power On - System receives power signal
2. POST (Power-On Self-Test) - Hardware detection and initialization
3. BIOS/UEFI Initialization - Firmware loading and configuration
4. Bootloader - Load the OS bootloader
5. Kernel Loading - Load OS kernel into memory
6. System Services - Start core system services and drivers
7. Desktop Environment - Load graphical interface and user environment
8. Boot Complete - System is ready

## 🔧 Failure Scenarios

### Supported Failure Types
- Operating System Not Found - Boot device configuration issues
- Boot Configuration Data Missing - Corrupted or missing BCD
- Hardware Failure - Memory or other hardware issues
- BIOS Misconfiguration - Incorrect boot order

### Virtual Tools
- BIOS Settings UI - Full BIOS simulation
- Command-Line Terminal - Windows Recovery Environment CLI
- Interactive Solutions - Step-by-step troubleshooting guidance

## 🎨 UI Features

- 🌙 Dark/Light theme support
- 📱 Fully responsive design
- ✨ Smooth animations
- 🎯 Intuitive user interface
- ♿ Accessibility support

## 🧪 Testing

This project includes a comprehensive test suite:

- Unit Tests: Vitest for component and logic tests
- E2E Tests: Cypress for end-to-end flow tests
- Type Checking: TypeScript static typing

## 📄 Project Structure

```
src/
├── components/              # Reusable components
│   ├── VirtualBios.vue         # Virtual BIOS interface
│   ├── VirtualTerminal.vue     # Virtual terminal
│   └── LoadingSpinner.vue      # Loading animation
├── composables/             # Vue composables
│   └── useBootSimulator.ts     # Boot simulator state management
├── data/                   # Static data
│   ├── bootStages.ts          # Boot stage data
│   └── bootErrors.ts          # Failure scenario data
├── types/                  # TypeScript type definitions
│   └── boot.ts                # Boot-related types
├── views/                  # Page components
│   ├── HomePage.vue           # Home page
│   ├── SimulatorPage.vue      # Simulator page
│   └── TroubleshootingPage.vue# Troubleshooting page
└── theme/                  # Styling and themes
    ├── variables.css          # CSS variables
    └── animations.css         # Animations
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgements

- [Ionic Framework](https://ionicframework.com/) - Excellent mobile UI framework
- [Vue.js](https://vuejs.org/) - Progressive JavaScript framework
- [TypeScript](https://www.typescriptlang.org/) - A superset of JavaScript
- [Vite](https://vitejs.dev/) - Fast build tool

---

⭐ If this project helps you, consider giving it a star!