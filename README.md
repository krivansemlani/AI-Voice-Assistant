# 🎤 AetherAI - Intelligent Physics Tutor Extension

<div align="center">
  <img src="icon.png" alt="AetherAI Logo" width="128" height="128">
  
  **Voice-Powered AI Physics Assistant for Chrome**
  
  [![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-4285F4?style=for-the-badge&logo=google-chrome&logoColor=white)](https://chrome.google.com/webstore)
  [![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
  [![AI Powered](https://img.shields.io/badge/AI-Powered-FF6B6B?style=for-the-badge&logo=openai&logoColor=white)](https://openrouter.ai)
  [![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)
</div>

---

## 🚀 **Project Overview**

**AetherAI** is an innovative Chrome extension that revolutionizes how students learn physics by combining cutting-edge technologies: **voice recognition**, **optical character recognition (OCR)**, and **artificial intelligence**. Simply speak your physics question, and AetherAI captures your screen, extracts text from images, and provides intelligent, step-by-step solutions using advanced AI models.

### ✨ **Key Features**

- 🎙️ **Voice Recognition**: Natural language input using Web Speech API
- 📸 **Screen Capture**: Automatic screenshot capture of the current tab
- 🔍 **OCR Integration**: Text extraction from images using OCR.Space API
- 🤖 **AI-Powered Analysis**: Intelligent physics problem solving with Llama 3 70B
- 📝 **Step-by-Step Solutions**: Detailed explanations with final answers
- 🎨 **Elegant UI**: Modern, responsive design with gold accent theme
- 📋 **Copy Functionality**: Easy answer copying to clipboard
- ⚡ **Real-time Processing**: Fast, seamless user experience

---

## 🛠️ **Technical Architecture**

### **Frontend Technologies**
- **HTML5** - Semantic markup and structure
- **CSS3** - Modern styling with CSS Grid/Flexbox
- **Vanilla JavaScript (ES6+)** - Core functionality and API integrations
- **Chrome Extension API** - Browser integration and permissions

### **AI & Cloud Services**
- **OpenRouter API** - Access to Llama 3 70B Instruct model
- **OCR.Space API** - Cloud-based optical character recognition
- **Web Speech API** - Browser-native voice recognition

### **Key Dependencies**
- `marked.min.js` - Markdown parsing for AI responses
- Chrome Extension Manifest V3 - Modern extension architecture

---

## 🔧 **Installation & Setup**

### **Prerequisites**
- Google Chrome browser (version 88+)
- OCR.Space API key
- OpenRouter API key

### **Installation Steps**

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ai-extension-project.git
   cd ai-extension-project
   ```

2. **Configure API Keys**
   ```javascript
   // In popup.js, add your API keys:
   const OCR_SPACE_API_KEY = 'your_ocr_space_api_key_here';
   const OPENROUTER_API_KEY = 'your_openrouter_api_key_here';
   ```

3. **Load Extension in Chrome**
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode" in the top right
   - Click "Load unpacked" and select the project folder
   - The AetherAI extension will appear in your extensions bar

4. **Grant Permissions**
   - Allow microphone access when prompted
   - Grant tab capture permissions

---

## 🎯 **Usage Guide**

### **Basic Workflow**
1. **Navigate** to any physics problem or image
2. **Click** the AetherAI extension icon
3. **Speak** your question clearly into the microphone
4. **Wait** for AI processing (screenshot + OCR + AI analysis)
5. **Review** the step-by-step solution provided
6. **Copy** the answer if needed

### **Example Use Cases**
- Solving physics homework problems
- Understanding complex diagrams and equations
- Getting explanations for textbook exercises
- Interactive learning with voice commands

---

## 🏗️ **Code Structure**

```
AI-Extension-Project/
├── manifest.json          # Chrome extension configuration
├── popup.html             # Main UI interface
├── popup.js              # Core JavaScript functionality
├── styles.css            # Modern CSS styling
├── icon.png              # Extension icon
├── mic-test.html         # Voice recognition testing
├── marked.min.js         # Markdown parser
└── README.md             # Project documentation
```

### **Core Functions**

- `runCloudOCR()` - Handles image-to-text conversion
- `askOpenRouter()` - Manages AI model communication
- `startSpeech()` - Initiates voice recognition
- `showSpinner()` - UI state management
- `escapeHTML()` - Security and display utilities

---

## 🎨 **Design Philosophy**

**AetherAI** features a sophisticated design system inspired by premium AI tools:

- **Color Palette**: Rich browns, elegant golds, and warm neutrals
- **Typography**: Inter for UI, Playfair Display for content
- **Layout**: Card-based design with smooth animations
- **UX**: Intuitive voice-first interaction model

---

## 🔒 **Security & Privacy**

- **Local Processing**: Voice recognition handled by browser
- **Secure APIs**: All external calls use HTTPS
- **Minimal Permissions**: Only requests necessary browser access
- **No Data Storage**: No user data persisted locally
- **API Key Protection**: Keys stored locally, not in repository

---

## 🚀 **Performance Optimizations**

- **Async/Await**: Non-blocking API calls
- **Error Handling**: Comprehensive error management
- **Loading States**: Visual feedback during processing
- **Responsive Design**: Optimized for various screen sizes
- **Memory Management**: Efficient resource utilization

---

## 🧪 **Testing**

### **Manual Testing**
- Voice recognition accuracy
- OCR text extraction quality
- AI response relevance
- Cross-browser compatibility
- Error handling scenarios

### **Test Files**
- `mic-test.html` - Voice recognition testing utility

---

## 🔮 **Future Enhancements**

- [ ] **Multi-language Support** - Expand beyond English
- [ ] **Subject Expansion** - Support for math, chemistry, biology
- [ ] **Offline Mode** - Local AI model integration
- [ ] **User Analytics** - Learning progress tracking
- [ ] **Custom AI Models** - Subject-specific fine-tuned models
- [ ] **Mobile Support** - Progressive Web App version

---

## 🤝 **Contributing**

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### **Development Setup**
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

## 📄 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 **About the Developer**

**Krivansemlani** - Full-Stack Developer & AI Enthusiast

- 🎓 Computer Science background
- 🤖 Passionate about AI/ML applications
- 🌐 Web development expertise
- 📱 Chrome extension specialist

**Connect with me:**
- [GitHub](https://github.com/krivansemlani)
- [LinkedIn](https://linkedin.com/in/krivansemlani)


---

## 🙏 **Acknowledgments**

- **OpenRouter** for providing access to advanced AI models
- **OCR.Space** for reliable text extraction services
- **Chrome Extensions Team** for excellent developer tools
- **Physics Education Community** for inspiration and feedback

---

<div align="center">
  <p><strong>Built with ❤️ for the future of education</strong></p>
  <p>⭐ Star this repo if you found it helpful!</p>
</div>
