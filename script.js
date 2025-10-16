/* ===== ENHANCED PINOY TRANSLATOR SCRIPT ===== */

// Global variables
let auth, db;
let voiceTranslator = null;

/* ===== FIREBASE CONFIGURATION ===== */
async function initializeFirebase() {
  try {
    // Import Firebase modules
    const { initializeApp } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js");
    const { getAuth } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js");
    const { getFirestore, collection, query, where, getDocs, addDoc, doc, setDoc, getDoc, updateDoc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");

    // Firebase config
    const firebaseConfig = {
      apiKey: "AIzaSyDfkQ2LSbksJ9xvq0dwuA52bfQyQyJAZN0",
      authDomain: "webapp-2424c.firebaseapp.com",
      projectId: "webapp-2424c",
      storageBucket: "webapp-2424c.firebasestorage.app",
      messagingSenderId: "905725715873",
      appId: "1:905725715873:web:62cdc756685bc345f3d7e0",
      measurementId: "G-S99Q7T4RFV"
    };

    // Initialize Firebase
    const app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);

    console.log("🔥 Firebase initialized successfully");

    // Initialize features based on current page
    const currentPage = window.location.pathname.split('/').pop();
    
    switch(currentPage) {
      case 'index.html':
      case '':
        initializeHomePage();
        break;
      case 'login.html':
        initializeLogin();
        break;
      case 'signup.html':
        initializeSignup();
        break;
      case 'translator.html':
        initializeTranslator();
        break;
      case 'ai-chat.html':
        initializeAIChat();
        break;
      case 'faq.html':
        initializeEnhancedFAQs();
        break;
      case 'about.html':
        initializeAboutPage();
        break;
      case 'profile.html':
        initializeProfile();
        break;
      case 'forgot-pass.html':
        initializeForgotPassword();
        break;
        case 'maps.html':
    initializeMaps();
    break;
    }

  } catch (error) {
    console.error("❌ Firebase initialization error:", error);
    showNotification('Failed to initialize app. Please refresh the page.', 'error');
  }
}

/* ===== ENHANCED ANIMATIONS & INTERACTIONS ===== */
function initializeAnimations() {
  // Add fade-in animation to all cards and containers
  const animatedElements = document.querySelectorAll('.card, .translate-card, .faq-item, .profile-card, .feature-card');
  animatedElements.forEach((element, index) => {
    element.style.animationDelay = `${index * 0.1}s`;
  });

  // Add hover effects to interactive elements
  initializeHoverEffects();
  initializeButtonAnimations();
  initializePageTransitions();
}

function initializeHoverEffects() {
  const hoverElements = document.querySelectorAll('.btn, .menu-item, .icon-btn, .text-link, .feature-item, .language-tag');
  
  hoverElements.forEach(element => {
    element.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-2px)';
    });
    
    element.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });
}

function initializeButtonAnimations() {
  const buttons = document.querySelectorAll('.btn');
  
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      // Ripple effect
      if (!this.classList.contains('no-ripple')) {
        createRippleEffect(this, e);
      }
      
      // Add loading state for auth buttons
      if (this.classList.contains('login-btn') || this.classList.contains('signup-btn') || this.classList.contains('save-profile-btn')) {
        this.classList.add('loading');
        setTimeout(() => {
          this.classList.remove('loading');
        }, 2000);
      }
    });
  });
}

function createRippleEffect(button, event) {
  const ripple = document.createElement('span');
  const rect = button.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = event.clientX - rect.left - size / 2;
  const y = event.clientY - rect.top - size / 2;
  
  ripple.style.cssText = `
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.6);
    transform: scale(0);
    animation: ripple 0.6s linear;
    width: ${size}px;
    height: ${size}px;
    left: ${x}px;
    top: ${y}px;
    pointer-events: none;
  `;
  
  button.style.position = 'relative';
  button.style.overflow = 'hidden';
  button.appendChild(ripple);
  
  setTimeout(() => {
    if (button.contains(ripple)) {
      button.removeChild(ripple);
    }
  }, 600);
}

function initializePageTransitions() {
  const links = document.querySelectorAll('a[href]:not([href^="#"]):not([href*="javascript:"])');
  
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      if (this.getAttribute('href') && !this.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        
        // Add page transition
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.3s ease';
        
        setTimeout(() => {
          window.location.href = this.getAttribute('href');
        }, 300);
      }
    });
  });
}

/* ===== PAGE INITIALIZATION FUNCTIONS ===== */
function initializeHomePage() {
  console.log('🏠 Home page initialized');
  initializeAnimations();
}

function initializeAboutPage() {
  console.log('ℹ️ About page initialized');
  initializeAnimations();
}

/* ===== AUTHENTICATION FUNCTIONS ===== */
async function signUpUser(email, password, username) {
  const { createUserWithEmailAndPassword } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js");
  const { setDoc, doc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");

  try {
    showNotification('Creating your account...', 'info');
    
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Save user data to Firestore
    await setDoc(doc(db, "users", user.uid), {
      username: username,
      email: email,
      createdAt: new Date(),
      profilePhoto: '',
      lastLogin: new Date()
    });
    
    showNotification('🎉 Registration successful! Redirecting...', 'success');
    setTimeout(() => {
      window.location.href = "login.html";
    }, 1500);
  } catch (error) {
    console.error("❌ Sign up error:", error);
    showNotification('Error: ' + error.message, 'error');
  }
}

async function loginUser(email, password) {
  const { signInWithEmailAndPassword } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js");

  try {
    showNotification('Signing you in...', 'info');
    
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Update last login
    const { updateDoc, doc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
    await updateDoc(doc(db, "users", user.uid), {
      lastLogin: new Date()
    });
    
    showNotification('✅ Login successful! Welcome back!', 'success');
    setTimeout(() => {
      window.location.href = "translator.html";
    }, 1500);
  } catch (error) {
    console.error("❌ Login error:", error);
    showNotification('Error: ' + error.message, 'error');
  }
}

async function resetPassword(email) {
  const { sendPasswordResetEmail } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js");

  try {
    showNotification('Sending reset email...', 'info');
    await sendPasswordResetEmail(auth, email);
    showNotification('📧 Password reset email sent! Check your inbox.', 'success');
  } catch (error) {
    console.error("❌ Password reset error:", error);
    showNotification('Error: ' + error.message, 'error');
  }
}

/* ===== PAGE-SPECIFIC INITIALIZATIONS ===== */
function initializeSignup() {
  const signupBtn = document.querySelector(".signup-btn");
  if (signupBtn) {
    signupBtn.addEventListener("click", async () => {
      const username = document.getElementById("username").value.trim();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value;
      const confirmPassword = document.getElementById("confirm-password").value;

      if (!username || !email || !password || !confirmPassword) {
        showNotification("Please fill in all fields.", "warning");
        return;
      }

      if (password !== confirmPassword) {
        showNotification("Passwords do not match!", "error");
        return;
      }

      if (password.length < 6) {
        showNotification("Password should be at least 6 characters long.", "warning");
        return;
      }

      if (!validateEmail(email)) {
        showNotification("Please enter a valid email address.", "warning");
        return;
      }

      await signUpUser(email, password, username);
    });
  }
  initializeAnimations();
}

function initializeLogin() {
  const loginBtn = document.querySelector(".login-btn");
  if (loginBtn) {
    loginBtn.addEventListener("click", async () => {
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();

      if (email === "" || password === "") {
        showNotification("Please enter both email and password.", "warning");
        return;
      }

      if (!validateEmail(email)) {
        showNotification("Please enter a valid email address.", "warning");
        return;
      }

      await loginUser(email, password);
    });
  }
  initializeAnimations();
}

function initializeForgotPassword() {
  const resetBtn = document.querySelector(".reset-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", async () => {
      const email = document.getElementById("email").value.trim();
      if (!email) {
        showNotification("Please enter your email address.", "warning");
        return;
      }
      
      if (!validateEmail(email)) {
        showNotification("Please enter a valid email address.", "warning");
        return;
      }
      
      await resetPassword(email);
    });
  }
  initializeAnimations();
}

/* ===== TRANSLATOR FUNCTIONALITY ===== */
function initializeTranslator() {
  // Initialize voice translator
  voiceTranslator = new EnhancedVoiceTranslator();
  
  // Initialize menu
  initializeMenu();
  
  // Initialize floating AI button
  initializeFloatingAIButton();
  
  // Initialize animations
  initializeAnimations();
  
  // Auto-translate functionality
  const inputBox = document.getElementById("inputText");
  const outputBox = document.getElementById("outputText");
  const fromSelect = document.getElementById("inputLang");
  const toSelect = document.getElementById("outputLang");

  if (inputBox && outputBox) {
    let translateTimeout;
    
    inputBox.addEventListener("input", () => {
      clearTimeout(translateTimeout);
      translateTimeout = setTimeout(() => {
        autoTranslate();
      }, 500);
    });

    // Auto-translate when language changes
    fromSelect.addEventListener("change", autoTranslate);
    toSelect.addEventListener("change", autoTranslate);
  }

  // Add copy functionality
  const copyBtn = document.querySelector('.icon-btn .fa-copy')?.closest('.icon-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', copyTranslation);
  }

  // Add clear functionality
  const clearBtn = document.querySelector('.icon-btn .fa-eraser')?.closest('.icon-btn');
  if (clearBtn) {
    clearBtn.addEventListener('click', clearText);
  }
}

function autoTranslate() {
  const inputText = document.getElementById("inputText").value.trim();
  const inputLang = document.getElementById("inputLang").value;
  const outputLang = document.getElementById("outputLang").value;
  const outputText = document.getElementById("outputText");

  if (!inputText) {
    outputText.value = "";
    return;
  }

  // Show loading state
  outputText.style.background = 'linear-gradient(90deg, #f0fff4 50%, transparent 50%)';
  outputText.style.backgroundSize = '200% 100%';
  outputText.style.animation = 'shimmer 0.8s ease-in-out';

  setTimeout(() => {
    const translatedText = mockTranslate(inputText, inputLang, outputLang);
    outputText.value = translatedText;
    outputText.style.animation = 'none';
    outputText.style.background = '';
  }, 800);
}

function mockTranslate(text, fromLang, toLang) {
  const translations = {
    'English-Bisaya': {
      'hello': 'kumusta',
      'thank you': 'salamat',
      'how are you': 'kumusta ka',
      'good morning': 'maayong buntag',
      'good afternoon': 'maayong hapon',
      'good evening': 'maayong gabii',
      'yes': 'oo',
      'no': 'dili',
      'please': 'palihug',
      'sorry': 'pasayloa ko',
      'i love you': 'gihigugma ko ikaw',
      'beautiful': 'gwapa/gwapo',
      'food': 'pagkaon',
      'water': 'tubig',
      'house': 'balay',
      'friend': 'amigo/amiga'
    },
    'English-Tagalog': {
      'hello': 'kumusta',
      'thank you': 'salamat',
      'how are you': 'kumusta ka',
      'good morning': 'magandang umaga',
      'good afternoon': 'magandang hapon',
      'good evening': 'magandang gabi',
      'yes': 'oo',
      'no': 'hindi',
      'please': 'pakiusap',
      'sorry': 'paumanhin',
      'i love you': 'mahal kita',
      'beautiful': 'maganda',
      'food': 'pagkain',
      'water': 'tubig',
      'house': 'bahay',
      'friend': 'kaibigan'
    },
    'Bisaya-English': {
      'kumusta': 'hello',
      'salamat': 'thank you',
      'maayong buntag': 'good morning',
      'oo': 'yes',
      'dili': 'no'
    },
    'Tagalog-English': {
      'kumusta': 'hello',
      'salamat': 'thank you',
      'magandang umaga': 'good morning',
      'oo': 'yes',
      'hindi': 'no'
    }
  };

  const key = `${fromLang}-${toLang}`;
  const lowerText = text.toLowerCase();

  if (translations[key] && translations[key][lowerText]) {
    return translations[key][lowerText];
  }

  // Simple word-by-word translation for longer texts
  const words = text.split(' ');
  const translatedWords = words.map(word => {
    const lowerWord = word.toLowerCase();
    return translations[key]?.[lowerWord] || word;
  });

  return translatedWords.join(' ');
}

function copyTranslation() {
  const outputText = document.getElementById("outputText");
  if (outputText && outputText.value) {
    outputText.select();
    document.execCommand("copy");
    showNotification('📋 Translation copied to clipboard!', 'success');
  } else {
    showNotification('No translation to copy', 'warning');
  }
}

function clearText() {
  const inputText = document.getElementById("inputText");
  const outputText = document.getElementById("outputText");
  
  if (inputText) inputText.value = '';
  if (outputText) outputText.value = '';
  
  showNotification('Text cleared', 'info');
}

/* ===== ENHANCED VOICE TRANSLATOR ===== */
class EnhancedVoiceTranslator {
  constructor() {
    this.recognition = null;
    this.synthesis = window.speechSynthesis;
    this.isRecording = false;
    this.permissionGranted = false;
    
    this.initializeElements();
    this.setupEventListeners();
    this.checkBrowserSupport();
  }
  
  initializeElements() {
    this.micBtn = document.getElementById('micBtn');
    this.speakBtn = document.getElementById('speakBtn');
    this.inputText = document.getElementById('inputText');
    this.outputText = document.getElementById('outputText');
    this.recordingStatus = document.getElementById('recordingStatus');
  }
  
  setupEventListeners() {
    // Enhanced microphone button with better feedback
    this.micBtn.addEventListener('click', (e) => {
      e.preventDefault();
      this.handleMicClick();
    });
    
    this.micBtn.addEventListener('touchstart', (e) => {
      e.preventDefault();
      this.handleMicClick();
    });

    // Enhanced speaker button
    this.speakBtn.addEventListener('click', (e) => {
      e.preventDefault();
      this.speakTranslation();
    });
    
    this.speakBtn.addEventListener('touchstart', (e) => {
      e.preventDefault();
      this.speakTranslation();
    });
  }

  checkBrowserSupport() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      this.micBtn.disabled = true;
      this.micBtn.title = "Speech recognition not supported in your browser";
      this.showMessage("Speech recognition is not supported in your browser", 'warning');
      return;
    }
    
    if (!this.synthesis) {
      this.speakBtn.disabled = true;
      this.speakBtn.title = "Speech synthesis not supported in your browser";
      this.showMessage("Text-to-speech is not supported in your browser", 'warning');
    }
    
    // Check if we're on mobile
    this.isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  }

  async handleMicClick() {
    if (this.isRecording) {
      this.stopRecording();
      return;
    }

    try {
      if (!this.permissionGranted) {
        await this.requestMicrophonePermission();
        return;
      }
      
      await this.startRecording();
    } catch (error) {
      this.showMessage('Error accessing microphone: ' + error.message, 'error');
    }
  }

  async requestMicrophonePermission() {
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        this.permissionGranted = true;
        stream.getTracks().forEach(track => track.stop());
        this.showMessage('🎤 Microphone access granted! Starting recording...', 'success');
        this.startRecording();
      } else {
        this.showMessage('Microphone access not supported in this browser', 'error');
      }
    } catch (error) {
      this.showMessage('Microphone permission denied. Please allow microphone access.', 'error');
    }
  }

  async startRecording() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      this.showMessage('Speech recognition not supported in your browser', 'error');
      return;
    }

    this.recognition = new SpeechRecognition();
    this.recognition.continuous = false;
    this.recognition.interimResults = true;
    this.recognition.lang = this.getLanguageCode(document.getElementById('inputLang').value);

    this.recognition.onstart = () => {
      this.isRecording = true;
      this.updateRecordingUI(true);
      this.showMessage('🎤 Listening... Speak now!', 'info');
    };

    this.recognition.onresult = (event) => {
      let finalTranscript = '';
      let interimTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript;
        } else {
          interimTranscript += transcript;
        }
      }

      if (interimTranscript) {
        this.inputText.value = interimTranscript;
        this.inputText.style.background = 'linear-gradient(90deg, #f0fff4 50%, transparent 50%)';
        this.inputText.style.backgroundSize = '200% 100%';
        this.inputText.style.animation = 'shimmer 0.5s ease-in-out';
      }

      if (finalTranscript) {
        this.inputText.value = finalTranscript;
        this.inputText.style.animation = 'none';
        this.inputText.style.background = '';
        autoTranslate();
        this.showMessage('✅ Speech captured successfully!', 'success');
      }
    };

    this.recognition.onend = () => {
      this.isRecording = false;
      this.updateRecordingUI(false);
    };

    this.recognition.onerror = (event) => {
      this.isRecording = false;
      this.updateRecordingUI(false);
      
      let errorMessage = "Speech recognition error: ";
      switch (event.error) {
        case 'not-allowed':
        case 'permission-denied':
          errorMessage = "Microphone permission denied. Please allow microphone access and try again.";
          this.permissionGranted = false;
          break;
        case 'audio-capture':
          errorMessage = "No microphone found. Please check your audio input devices.";
          break;
        case 'network':
          errorMessage = "Network error occurred during speech recognition.";
          break;
        case 'no-speech':
          errorMessage = "No speech detected. Please try speaking again.";
          break;
        case 'aborted':
          errorMessage = "Speech recognition was aborted.";
          break;
        default:
          errorMessage += event.error;
      }
      
      this.showMessage('❌ ' + errorMessage, 'error');
    };

    try {
      this.recognition.start();
    } catch (error) {
      console.error("Error starting speech recognition:", error);
      this.showMessage("Error starting voice recognition. Please try again.", 'error');
    }
  }

  stopRecording() {
    if (this.recognition) {
      this.recognition.stop();
    }
    this.isRecording = false;
    this.updateRecordingUI(false);
  }

  updateRecordingUI(recording) {
    if (recording) {
      this.micBtn.classList.add('recording');
      this.micBtn.innerHTML = '<i class="fas fa-stop"></i>';
      this.micBtn.style.background = '#e53e3e';
      this.recordingStatus.textContent = "Listening...";
      this.recordingStatus.style.color = "#e53e3e";
    } else {
      this.micBtn.classList.remove('recording');
      this.micBtn.innerHTML = '<i class="fas fa-microphone"></i>';
      this.micBtn.style.background = '';
      this.recordingStatus.textContent = "";
    }
  }

  speakTranslation() {
    const text = this.outputText.value;
    if (!text) {
      this.showMessage('No text to speak', 'warning');
      return;
    }

    this.synthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = this.getLanguageCode(document.getElementById('outputLang').value);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onstart = () => {
      this.speakBtn.style.background = '#38a169';
      this.speakBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
      this.showMessage('🔊 Speaking...', 'info');
    };

    utterance.onend = () => {
      this.speakBtn.style.background = '';
      this.speakBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
    };

    utterance.onerror = () => {
      this.speakBtn.style.background = '';
      this.speakBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
      this.showMessage('Error with text-to-speech', 'error');
    };

    try {
      this.synthesis.speak(utterance);
    } catch (error) {
      console.error("Error starting speech synthesis:", error);
      this.showMessage("Text-to-speech not available on this device", 'error');
    }
  }

  getLanguageCode(language) {
    const languageCodes = {
      'English': 'en-US',
      'Tagalog': 'tl-PH',
      'Bisaya': 'ceb-PH',
      'Filipino': 'tl-PH'
    };
    return languageCodes[language] || 'en-US';
  }

  showMessage(message, type = 'info') {
    showNotification(message, type);
  }
}

/* ===== MENU FUNCTIONALITY ===== */
function initializeMenu() {
  const menuBtn = document.querySelector('.menu-btn');
  const closeMenuBtn = document.getElementById('closeMenu');
  const menuOverlay = document.getElementById('menuOverlay');
  const sideMenu = document.getElementById('sideMenu');
  const logoutBtn = document.getElementById('logoutBtn');

  // Open menu
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      sideMenu.classList.add('open');
      menuOverlay.style.display = 'block';
      document.body.style.overflow = 'hidden';
    });
  }

  // Close menu
  function closeMenu() {
    sideMenu.classList.remove('open');
    menuOverlay.style.display = 'none';
    document.body.style.overflow = '';
  }

  if (closeMenuBtn) {
    closeMenuBtn.addEventListener('click', closeMenu);
  }

  if (menuOverlay) {
    menuOverlay.addEventListener('click', closeMenu);
  }

  // Logout functionality
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      try {
        const { signOut } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js");
        await signOut(auth);
        showNotification('👋 Logged out successfully!', 'success');
        setTimeout(() => {
          window.location.href = 'index.html';
        }, 1000);
      } catch (error) {
        console.error('Logout error:', error);
        showNotification('Error logging out: ' + error.message, 'error');
      }
    });
  }

  // Load user data if logged in
  loadUserData();
}

async function loadUserData() {
  try {
    const { onAuthStateChanged } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js");
    const { getDoc, doc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
    
    onAuthStateChanged(auth, async (user) => {
      if (user) {
        // User is signed in
        const usernameElement = document.getElementById('menuUsername');
        const profileUsername = document.getElementById('username');
        const emailElement = document.getElementById('email');
        
        if (usernameElement) {
          try {
            const userDoc = await getDoc(doc(db, "users", user.uid));
            if (userDoc.exists()) {
              const userData = userDoc.data();
              const displayName = userData.username || user.email.split('@')[0];
              
              usernameElement.textContent = displayName;
              if (profileUsername) profileUsername.value = displayName;
              if (emailElement) emailElement.value = user.email;
              
              // Load profile picture
              if (userData.profilePhoto) {
                loadProfilePicture(userData.profilePhoto);
              }
            } else {
              const displayName = user.email.split('@')[0];
              usernameElement.textContent = displayName;
              if (profileUsername) profileUsername.value = displayName;
              if (emailElement) emailElement.value = user.email;
            }
          } catch (error) {
            console.error("Error loading user data:", error);
            const displayName = user.email.split('@')[0];
            usernameElement.textContent = displayName;
            if (profileUsername) profileUsername.value = displayName;
            if (emailElement) emailElement.value = user.email;
          }
        }
      } else {
        // User is not signed in, redirect to login if on protected page
        const protectedPages = ['translator.html', 'profile.html', 'ai-chat.html'];
        const currentPage = window.location.pathname.split('/').pop();
        if (protectedPages.includes(currentPage)) {
          window.location.href = 'login.html';
        }
      }
    });
  } catch (error) {
    console.error("Error setting up auth state:", error);
  }
}

function loadProfilePicture(imageData) {
  const profilePicture = document.getElementById('profilePicture');
  const menuProfilePicture = document.getElementById('menuProfilePicture');
  const profilePlaceholder = document.getElementById('profilePlaceholder');
  const profileContainer = document.querySelector('.profile-picture-container');
  const menuUserAvatar = document.getElementById('menuUserAvatar');
  
  if (profilePicture && profilePlaceholder && profileContainer) {
    profilePicture.src = imageData;
    profileContainer.classList.add('profile-picture-loaded');
  }
  
  if (menuProfilePicture && menuUserAvatar) {
    menuProfilePicture.src = imageData;
    menuUserAvatar.classList.add('user-avatar-loaded');
  }
}

/* ===== PROFILE FUNCTIONALITY ===== */
function initializeProfile() {
  const saveBtn = document.getElementById('saveProfile');
  const changePhotoBtn = document.getElementById('changePhotoBtn');
  const profilePhotoInput = document.getElementById('profilePhoto');
  
  // Load current user data
  loadUserData();
  
  if (saveBtn) {
    saveBtn.addEventListener('click', async () => {
      await updateProfile();
    });
  }
  
  if (changePhotoBtn) {
    changePhotoBtn.addEventListener('click', () => {
      profilePhotoInput.click();
    });
  }
  
  if (profilePhotoInput) {
    profilePhotoInput.addEventListener('change', async (event) => {
      await handleProfilePhotoChange(event);
    });
  }
  
  initializeAnimations();
}

async function handleProfilePhotoChange(event) {
  const file = event.target.files[0];
  if (!file) return;
  
  // Validate file type
  if (!file.type.startsWith('image/')) {
    showNotification('Please select an image file.', 'warning');
    return;
  }
  
  // Validate file size (max 5MB)
  if (file.size > 5 * 1024 * 1024) {
    showNotification('Please select an image smaller than 5MB.', 'warning');
    return;
  }
  
  try {
    const user = auth.currentUser;
    if (!user) {
      showNotification('Please log in to update your profile picture.', 'warning');
      return;
    }
    
    // Show loading state
    const container = document.querySelector('.profile-picture-container');
    container.classList.add('loading');
    
    // Convert image to base64 for storage
    const reader = new FileReader();
    reader.onload = async function(e) {
      try {
        const { updateDoc, doc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
        
        // Save to Firestore
        await updateDoc(doc(db, "users", user.uid), {
          profilePhoto: e.target.result,
          updatedAt: new Date()
        });
        
        // Update UI
        loadProfilePicture(e.target.result);
        showNotification('✅ Profile picture updated successfully!', 'success');
        
      } catch (error) {
        console.error("Error saving profile picture:", error);
        showNotification("Error updating profile picture: " + error.message, 'error');
      } finally {
        container.classList.remove('loading');
      }
    };
    
    reader.readAsDataURL(file);
    
  } catch (error) {
    console.error("Error handling profile photo:", error);
    showNotification("Error updating profile picture: " + error.message, 'error');
  }
}

async function updateProfile() {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirm-password').value;
  
  try {
    const { updatePassword } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js");
    const { updateDoc, doc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
    
    const user = auth.currentUser;
    
    if (!user) {
      showNotification('Please log in to update your profile.', 'warning');
      return;
    }
    
    let updates = { updatedAt: new Date() };
    
    // Update username in Firestore
    if (username) {
      updates.username = username;
    }
    
    await updateDoc(doc(db, "users", user.uid), updates);
    
    // Update password if provided
    if (password) {
      if (password !== confirmPassword) {
        showNotification("Passwords don't match!", 'error');
        return;
      }
      
      if (password.length < 6) {
        showNotification("Password should be at least 6 characters long.", 'warning');
        return;
      }
      
      await updatePassword(user, password);
    }
    
    showNotification('✅ Profile updated successfully!', 'success');
    
    // Clear password fields
    document.getElementById('password').value = '';
    document.getElementById('confirm-password').value = '';
    
    // Update menu username
    const menuUsername = document.getElementById('menuUsername');
    if (menuUsername && username) {
      menuUsername.textContent = username;
    }
    
  } catch (error) {
    console.error("Error updating profile:", error);
    showNotification("Error updating profile: " + error.message, 'error');
  }
}

/* ===== AI CHAT FUNCTIONALITY ===== */
function initializeAIChat() {
  const chatInput = document.getElementById('chatInput');
  const sendButton = document.getElementById('sendMessage');
  const chatMessages = document.getElementById('chatMessages');
  const suggestionButtons = document.querySelectorAll('.suggestion-btn');

  // Auto-resize textarea
  if (chatInput) {
    chatInput.addEventListener('input', function() {
      this.style.height = 'auto';
      this.style.height = Math.min(this.scrollHeight, 100) + 'px';
    });

    // Send message on Enter (but allow Shift+Enter for new line)
    chatInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    });
  }

  // Send button click
  if (sendButton) {
    sendButton.addEventListener('click', sendMessage);
  }

  // Suggestion buttons
  suggestionButtons.forEach(button => {
    button.addEventListener('click', function() {
      const prompt = this.getAttribute('data-prompt');
      chatInput.value = prompt;
      chatInput.focus();
      chatInput.style.height = 'auto';
      chatInput.style.height = Math.min(chatInput.scrollHeight, 100) + 'px';
    });
  });

  async function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    // Add user message to chat
    addMessageToChat(message, 'user');
    chatInput.value = '';
    chatInput.style.height = 'auto';

    // Show typing indicator
    showTypingIndicator();

    // Disable send button while processing
    sendButton.disabled = true;

    try {
      // Get AI response
      const aiResponse = await getAIResponse(message);
      removeTypingIndicator();
      addMessageToChat(aiResponse, 'ai');
    } catch (error) {
      removeTypingIndicator();
      addMessageToChat("Sorry, I'm having trouble responding right now. Please try again later.", 'ai');
      console.error("AI Chat error:", error);
    } finally {
      sendButton.disabled = false;
      chatInput.focus();
    }
  }

  function addMessageToChat(content, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message fade-in`;
    
    const avatarDiv = document.createElement('div');
  }
}
/* ===== NAVIGATION FUNCTIONS ===== */
function gologin() {
    console.log("Login navigation clicked");
    window.location.href = "login.html";
}

function goSignup() {
    console.log("Sign Up navigation clicked");
    window.location.href = "signup.html";
}

/* ===== UTILITY FUNCTIONS ===== */
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showNotification(message, type = 'info') {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;

    // Add styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 20px;
                border-radius: 8px;
                color: white;
                z-index: 10000;
                max-width: 400px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                display: flex;
                align-items: center;
                justify-content: space-between;
                animation: slideIn 0.3s ease-out;
            }
            .notification.success { background: #38a169; }
            .notification.error { background: #e53e3e; }
            .notification.warning { background: #dd6b20; }
            .notification.info { background: #3182ce; }
            .notification-close {
                background: none;
                border: none;
                color: white;
                font-size: 18px;
                cursor: pointer;
                margin-left: 10px;
            }
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(styles);
    }

    document.body.appendChild(notification);

    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);

    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
}

/* ===== MISSING FUNCTIONS ===== */
function initializeFloatingAIButton() {
    // Implementation for floating AI button
    console.log("Floating AI button initialized");
}

function initializeEnhancedFAQs() {
    // Implementation for enhanced FAQs
    console.log("Enhanced FAQs initialized");
}

// Complete the incomplete AI chat function
function addMessageToChat(content, sender) {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;

    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message fade-in`;
    
    const avatarDiv = document.createElement('div');
    avatarDiv.className = 'message-avatar';
    avatarDiv.innerHTML = sender === 'user' ? '👤' : '🤖';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = content;
    
    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(contentDiv);
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;

    const typingDiv = document.createElement('div');
    typingDiv.id = 'typing-indicator';
    typingDiv.className = 'message ai-message typing';
    typingDiv.innerHTML = `
        <div class="message-avatar">🤖</div>
        <div class="message-content">
            <div class="typing-dots">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

async function getAIResponse(message) {
    // Mock AI response - replace with actual AI service
    const responses = [
        "I understand you're asking about Philippine languages. How can I help you with translation?",
        "That's an interesting question about Filipino culture!",
        "I'd be happy to help you learn more about Tagalog or Bisaya phrases.",
        "For accurate translations, try using our main translator tool with specific phrases."
    ];
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
    
    return responses[Math.floor(Math.random() * responses.length)];
}

/* ===== INITIALIZE APP ===== */
// Start the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeFirebase();
});
/* ===== NAVIGATION FUNCTIONS ===== */
function goBack() {
    console.log("Back button clicked");
    window.history.back();
}

function gologin() {
    console.log("Login navigation clicked");
    window.location.href = "login.html";
}

function goSignup() {
    console.log("Sign Up navigation clicked");
    window.location.href = "signup.html";
}
/* ===== BOTTOM NAVIGATION FUNCTIONALITY ===== */
function initializeBottomNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const currentPage = getCurrentPage();
    
    // Remove active class from all items
    navItems.forEach(item => {
        item.classList.remove('active');
        
        // Set active class based on current page
        if (item.getAttribute('data-tab') === currentPage) {
            item.classList.add('active');
        }
        
        // Add click handler for smooth transitions
        item.addEventListener('click', function(e) {
            if (!this.classList.contains('active')) {
                // Add page transition
                document.body.style.opacity = '0.7';
                document.body.style.transition = 'opacity 0.3s ease';
                
                // Remove active class from all items
                navItems.forEach(nav => nav.classList.remove('active'));
                
                // Add active class to clicked item
                this.classList.add('active');
                
                setTimeout(() => {
                    document.body.style.opacity = '1';
                }, 300);
            }
        });
    });
}

function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('translator.html') || path === '/' || path === '/index.html') {
        return 'translator';
    } else if (path.includes('ai-chat.html')) {
        return 'ai-chat';
    } else if (path.includes('maps.html')) {
        return 'maps';
    }
    return 'translator'; // default
}

// Update initializeTranslator function to include bottom nav
function initializeTranslator() {
    // Initialize voice translator
    voiceTranslator = new EnhancedVoiceTranslator();
    
    // Initialize menu
    initializeMenu();
    
    // Initialize floating AI button
    initializeFloatingAIButton();
    
    // Initialize bottom navigation
    initializeBottomNavigation();
    
    // Initialize animations
    initializeAnimations();
    
    // Auto-translate functionality
    const inputBox = document.getElementById("inputText");
    const outputBox = document.getElementById("outputText");
    const fromSelect = document.getElementById("inputLang");
    const toSelect = document.getElementById("outputLang");

    if (inputBox && outputBox) {
        let translateTimeout;
        
        inputBox.addEventListener("input", () => {
            clearTimeout(translateTimeout);
            translateTimeout = setTimeout(() => {
                autoTranslate();
            }, 500);
        });

        // Auto-translate when language changes
        fromSelect.addEventListener("change", autoTranslate);
        toSelect.addEventListener("change", autoTranslate);
    }

    // Add copy functionality
    const copyBtn = document.querySelector('.icon-btn .fa-copy')?.closest('.icon-btn');
    if (copyBtn) {
        copyBtn.addEventListener('click', copyTranslation);
    }

    // Add clear functionality
    const clearBtn = document.querySelector('.icon-btn .fa-eraser')?.closest('.icon-btn');
    if (clearBtn) {
        clearBtn.addEventListener('click', clearText);
    }
}

// Update initializeAIChat function to include bottom nav
function initializeAIChat() {
    const chatInput = document.getElementById('chatInput');
    const sendButton = document.getElementById('sendMessage');
    const chatMessages = document.getElementById('chatMessages');
    const suggestionButtons = document.querySelectorAll('.suggestion-btn');

    // Initialize bottom navigation
    initializeBottomNavigation();
    
    // Initialize animations
    initializeAnimations();

    // Auto-resize textarea
    if (chatInput) {
        chatInput.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = Math.min(this.scrollHeight, 100) + 'px';
        });

        // Send message on Enter (but allow Shift+Enter for new line)
        chatInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });
    }

    // Send button click
    if (sendButton) {
        sendButton.addEventListener('click', sendMessage);
    }

    // Suggestion buttons
    suggestionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const prompt = this.getAttribute('data-prompt');
            chatInput.value = prompt;
            chatInput.focus();
            chatInput.style.height = 'auto';
            chatInput.style.height = Math.min(chatInput.scrollHeight, 100) + 'px';
        });
    });

    async function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;

        // Add user message to chat
        addMessageToChat(message, 'user');
        chatInput.value = '';
        chatInput.style.height = 'auto';

        // Show typing indicator
        showTypingIndicator();

        // Disable send button while processing
        sendButton.disabled = true;

        try {
            // Get AI response
            const aiResponse = await getAIResponse(message);
            removeTypingIndicator();
            addMessageToChat(aiResponse, 'ai');
        } catch (error) {
            removeTypingIndicator();
            addMessageToChat("Sorry, I'm having trouble responding right now. Please try again later.", 'ai');
            console.error("AI Chat error:", error);
        } finally {
            sendButton.disabled = false;
            chatInput.focus();
        }
    }
}

/* ===== SIMPLE MAPS FUNCTIONALITY ===== */
let map;
let userMarker;
let userCircle;

function initializeMaps() {
    console.log('🗺️ Maps page initialized');
    
    // Initialize map
    initializeMap();
    
    // Initialize map controls
    initializeMapControls();
    
    // Initialize bottom navigation
    initializeBottomNavigation();
    
    // Initialize animations
    initializeAnimations();
    
    // Get user location
    getUserLocation();
}

function initializeMap() {
    // Default to Philippines center
    const phCenter = [14.5995, 120.9842]; // Manila center
    
    // Create map
    map = L.map('map').setView(phCenter, 13);
    
    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18
    }).addTo(map);
}

function initializeMapControls() {
    const locateBtn = document.getElementById('locateBtn');
    const zoomInBtn = document.getElementById('zoomInBtn');
    const zoomOutBtn = document.getElementById('zoomOutBtn');
    
    if (locateBtn) {
        locateBtn.addEventListener('click', () => {
            getUserLocation();
        });
    }
    
    if (zoomInBtn) {
        zoomInBtn.addEventListener('click', () => {
            map.zoomIn();
        });
    }
    
    if (zoomOutBtn) {
        zoomOutBtn.addEventListener('click', () => {
            map.zoomOut();
        });
    }
}

function getUserLocation() {
    if (!navigator.geolocation) {
        showNotification('Geolocation is not supported by your browser', 'error');
        updateLocationStatus('Geolocation not supported', 'error');
        return;
    }
    
    updateLocationStatus('Getting your location...', 'info');
    
    navigator.geolocation.getCurrentPosition(
        (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            const accuracy = position.coords.accuracy;
            
            // Update user location on map
            updateUserLocation(lat, lon, accuracy);
            
            // Update location info with address
            updateLocationInfo(lat, lon);
            
            showNotification('📍 Your location found!', 'success');
            
        },
        (error) => {
            console.error('Geolocation error:', error);
            let errorMessage = 'Unable to get your location';
            
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    errorMessage = 'Location access denied. Please enable location permissions.';
                    break;
                case error.POSITION_UNAVAILABLE:
                    errorMessage = 'Location information unavailable.';
                    break;
                case error.TIMEOUT:
                    errorMessage = 'Location request timed out.';
                    break;
            }
            
            showNotification(errorMessage, 'error');
            updateLocationStatus(errorMessage, 'error');
        },
        {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 60000
        }
    );
}

function updateUserLocation(lat, lon, accuracy) {
    // Remove existing user marker and circle
    if (userMarker) {
        map.removeLayer(userMarker);
    }
    if (userCircle) {
        map.removeLayer(userCircle);
    }
    
    // Create green circle for user location
    userCircle = L.circle([lat, lon], {
        color: '#4CAF50',
        fillColor: '#4CAF50',
        fillOpacity: 0.2,
        radius: accuracy
    }).addTo(map);
    
    // Create user marker in the center
    userMarker = L.marker([lat, lon], {
        icon: L.divIcon({
            className: 'user-location-circle',
            html: '<div style="background: #4CAF50; width: 14px; height: 14px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3);"></div>',
            iconSize: [20, 20],
            iconAnchor: [10, 10]
        })
    }).addTo(map)
    .bindPopup(`
        <div style="text-align: center; min-width: 200px; font-family: Poppins, sans-serif;">
            <div style="font-weight: bold; color: #4CAF50; margin-bottom: 8px; font-size: 16px;">You are here</div>
            <div style="font-size: 13px; color: #666; line-height: 1.4;">
                Accuracy: ${Math.round(accuracy)} meters<br>
                Coordinates: ${lat.toFixed(6)}, ${lon.toFixed(6)}
            </div>
        </div>
    `);
    
    // Center map on user location
    map.setView([lat, lon], 16);
}

async function updateLocationInfo(lat, lon) {
    const coordinatesElement = document.getElementById('coordinates');
    const addressElement = document.getElementById('area'); // Using the same element but for address
    const statusElement = document.getElementById('locationStatus');
    
    if (coordinatesElement) {
        coordinatesElement.textContent = `${lat.toFixed(6)}, ${lon.toFixed(6)}`;
    }
    
    if (addressElement) {
        addressElement.textContent = 'Getting address...';
        addressElement.style.color = '#3182ce';
        
        // Get full address from coordinates
        const fullAddress = await getFullAddress(lat, lon);
        addressElement.textContent = fullAddress;
        addressElement.style.color = '#4CAF50';
    }
    
    if (statusElement) {
        statusElement.textContent = 'Location found';
        statusElement.style.color = '#4CAF50';
    }
}

async function getFullAddress(lat, lon) {
    try {
        const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=18&addressdetails=1`
        );
        
        const data = await response.json();
        
        if (data && data.display_name) {
            // Return the full display name (complete address)
            return data.display_name;
        } else if (data && data.address) {
            // Build address from components if display_name is not available
            const address = data.address;
            const addressParts = [];
            
            // Add address components in order of specificity
            if (address.road) addressParts.push(address.road);
            if (address.neighbourhood) addressParts.push(address.neighbourhood);
            if (address.suburb) addressParts.push(address.suburb);
            if (address.city) addressParts.push(address.city);
            if (address.town) addressParts.push(address.town);
            if (address.village) addressParts.push(address.village);
            if (address.municipality) addressParts.push(address.municipality);
            if (address.state) addressParts.push(address.state);
            if (address.country) addressParts.push(address.country);
            
            return addressParts.join(', ') || 'Address not available';
        }
    } catch (error) {
        console.error('Reverse geocoding error:', error);
        return 'Unable to get address';
    }
    
    return 'Address not available';
}

function updateLocationStatus(message, type = 'info') {
    const statusElement = document.getElementById('locationStatus');
    if (statusElement) {
        statusElement.textContent = message;
        
        switch(type) {
            case 'error':
                statusElement.style.color = '#e53e3e';
                break;
            case 'success':
                statusElement.style.color = '#4CAF50';
                break;
            default:
                statusElement.style.color = '#3182ce';
        }
    }
}

