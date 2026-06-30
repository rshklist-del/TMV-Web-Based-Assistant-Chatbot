// ============================================
// Knowledge Base
// ============================================

const knowledgeBase = {
  courses: {
    keywords: ['courses', 'course', 'programs', 'program', 'degrees', 'degree'],
    response: `**📚 Available Programs**

**Technology & Computers**
• Bachelor of Computer Applications (BCA)
• Master of Computer Applications (MCA)
• B.Tech IT & Computer Science

**Management**
• Bachelor of Business Administration (BBA)
• Master of Business Administration (MBA)
• Executive MBA

**Design & Media**
• B.Sc Animation & VFX
• B.Sc Graphic Design
• B.Sc Digital Media

**Law**
• Bachelor of Laws (LLB) - 3 Years
• Integrated BA LLB - 5 Years
• Corporate Law Specialization`,
    chips: ['Technology', 'Management', 'Design & Media', 'Law']
  },
  fees: {
    keywords: ['fee', 'fees', 'cost', 'price', 'tuition', 'charges', 'afford'],
    response: `**💰 Fee Structure (Annual)**

**Undergraduate Programs:**
• BCA: ₹60,000 - ₹80,000
• BBA: ₹50,000 - ₹70,000
• B.Sc (Animation/Design): ₹65,000 - ₹85,000
• LLB (3-Year): ₹55,000 - ₹75,000

**Postgraduate Programs:**
• MCA: ₹90,000 - ₹1,20,000
• MBA: ₹1,00,000 - ₹1,50,000
• LLB Integrated: ₹70,000 - ₹90,000

*Scholarships & financial aid available. Contact admissions for details.*`,
    chips: ['BCA Fees', 'MBA Fees', 'Scholarship Info', 'Apply Now']
  },
  admission: {
    keywords: ['admission', 'admissions', 'apply', 'application', 'enroll', 'eligible', 'eligibility'],
    response: `**🎓 Admission Process & Eligibility**

**Eligibility Criteria:**
• 12th Pass (Science/Commerce/Arts) for UG
• Bachelor's Degree for PG programs
• English proficiency
• Valid entrance exam scores (if applicable)

**Documents Required:**
• High school/College mark sheets
• Transfer Certificate
• Character Certificate
• ID Proof (Aadhar/Passport)
• 4 Passport-size photos
• Completed application form

**Admission Steps:**
1. Online application submission
2. Document verification
3. Entrance test (if applicable)
4. Merit list declaration
5. Counselling session
6. Fee submission & enrollment`,
    chips: ['Required Documents', 'Important Dates', 'Contact Admissions', 'Available Courses']
  },
  contact: {
    keywords: ['contact', 'phone', 'email', 'address', 'website', 'reach', 'call'],
    response: `**📞 Contact Information**

**Tilak Maharashtra Vidyapeeth**
📍 Pune, Maharashtra
Phone: +91-20-9876-5432
Email: admissions@tmv.edu.in
Website: www.tmv.edu.in

**Admission Office Hours:**
Monday - Friday: 10:00 AM - 6:00 PM
Saturday: 10:00 AM - 2:00 PM
Sunday: Closed

**Quick Links:**
• Online Application Portal
• Download Prospectus
• Virtual Campus Tour
• Schedule Counselling

Feel free to call or visit our campus!`,
    chips: ['Available Courses', 'Fee Structure', 'Admission Process', 'More Info']
  },
  greeting: {
    keywords: ['hello', 'hi', 'hey', 'hi there', 'hello there', 'greetings'],
    response: `**👋 Hello! Welcome to TMV Admission Assistant**

I'm here to help you with information about:
• 📚 Available Courses & Programs
• 💰 Fee Structure & Scholarships
• 🎓 Admission Process & Eligibility
• 📞 Contact Information

What would you like to know about Tilak Maharashtra Vidyapeeth?`,
    chips: ['Available Courses', 'Fee Structure', 'Admission Process', 'Contact Info']
  }
};

// Default response
const defaultResponse = {
  response: `Sorry, I didn't quite understand that. 😕

I can help you with:
• **Courses** - View available programs
• **Fees** - Fee structure & scholarships
• **Admission** - Admission process & eligibility
• **Contact** - Contact information

Feel free to ask!`,
  chips: ['Available Courses', 'Fee Structure', 'Admission Process', 'Contact Info']
};

let isBotTyping = false;
let messageHistory = JSON.parse(localStorage.getItem('tmv_chat_messages')) || [];
let currentUser = null;

function handleSendMessage() {
  if (isBotTyping) return;

  const userInput = window.userInputRef;
  const sendBtn = window.sendBtnRef;
  const message = userInput.value.trim();

  if (message === '') return;

  isBotTyping = true;
  sendBtn.disabled = true;

  addMessage(message, 'user');
  saveMessageToDb(message, 'user'); // NEW: Save user message to MySQL
  userInput.value = '';
  userInput.focus();

  showTypingIndicator();

  setTimeout(() => {
    removeTypingIndicator();
    const botResponse = getBotResponse(message);
    addMessage(botResponse.response, 'bot', botResponse.chips);
    saveMessageToDb(botResponse.response, 'bot'); // NEW: Save bot response to MySQL
    updateSidebarHistory(); // ADD THIS LINE HERE

    scrollToBottom();
    isBotTyping = false;
    sendBtn.disabled = false;
  }, 800);
}

function addMessage(text, sender, chips = []) {
  const chatMessages = window.chatMessagesRef;
  const userInput = window.userInputRef;

  const messageWrapper = document.createElement('div');
  messageWrapper.className = `message-wrapper ${sender}`;

  if (sender === 'bot') {
    const messageContent = document.createElement('div');
    messageContent.className = 'bot-message-content';

    const botIcon = document.createElement('div');
    botIcon.className = 'bot-icon';
    botIcon.innerHTML = '🤖';

    const messageBubble = document.createElement('div');
    messageBubble.className = 'message-bubble bot-bubble';
    messageBubble.innerHTML = formatBotMessage(text);

    messageContent.appendChild(botIcon);
    messageContent.appendChild(messageBubble);
    messageWrapper.appendChild(messageContent);

    chatMessages.appendChild(messageWrapper);

    if (chips && chips.length > 0) {
      const chipsContainer = document.createElement('div');
      chipsContainer.className = 'quick-reply-container';

      chips.forEach((chip, index) => {
        const chipBtn = document.createElement('button');
        chipBtn.className = 'quick-reply-chip';
        chipBtn.textContent = chip;
        chipBtn.style.opacity = '0';
        chipBtn.style.animation = 'chipFade 0.25s ease forwards';
        chipBtn.style.animationDelay = `${index * 80}ms`;

        chipBtn.addEventListener('mouseenter', () => {
          chipBtn.style.background = '#00ABE4';
          chipBtn.style.color = '#FFFFFF';
        });

        chipBtn.addEventListener('mouseleave', () => {
          chipBtn.style.background = 'transparent';
          chipBtn.style.color = '#00ABE4';
        });

        chipBtn.addEventListener('click', () => {
          userInput.value = chip;
          userInput.focus();
          handleSendMessage();
        });

        chipsContainer.appendChild(chipBtn);
      });

      messageWrapper.appendChild(chipsContainer);
    }
  } else {
    const messageContent = document.createElement('div');
    messageContent.className = 'user-message-content';

    const messageBubble = document.createElement('div');
    messageBubble.className = 'message-bubble user-bubble';
    messageBubble.textContent = text;

    const userAvatar = document.createElement('div');
    userAvatar.className = 'user-avatar';
    userAvatar.innerHTML = '👤';

    messageContent.appendChild(messageBubble);
    messageContent.appendChild(userAvatar);
    messageWrapper.appendChild(messageContent);

    chatMessages.appendChild(messageWrapper);
  }

  scrollToBottom();
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function formatBotMessage(text) {
  let safeText = escapeHtml(text);
  safeText = safeText.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  safeText = safeText.replace(/\n/g, '<br>');
  return safeText;
}

function showTypingIndicator() {
  const chatMessages = window.chatMessagesRef;

  const messageWrapper = document.createElement('div');
  messageWrapper.className = 'message-wrapper bot';
  messageWrapper.id = 'typingIndicator';

  const messageContent = document.createElement('div');
  messageContent.className = 'bot-message-content';

  const botIcon = document.createElement('div');
  botIcon.className = 'bot-icon';
  botIcon.innerHTML = '🤖';

  const typingBubble = document.createElement('div');
  typingBubble.className = 'message-bubble bot-bubble typing-indicator';

  for (let i = 0; i < 3; i++) {
    const dot = document.createElement('div');
    dot.className = 'typing-dot';
    typingBubble.appendChild(dot);
  }

  messageContent.appendChild(botIcon);
  messageContent.appendChild(typingBubble);
  messageWrapper.appendChild(messageContent);
  chatMessages.appendChild(messageWrapper);

  scrollToBottom();
}

function removeTypingIndicator() {
  const typingIndicator = document.getElementById('typingIndicator');
  if (typingIndicator) {
    typingIndicator.remove();
  }
}

function scrollToBottom() {
  const chatBody = document.getElementById('chatBody');
  if (!chatBody) return;
  chatBody.scrollTop = chatBody.scrollHeight;
}

function getBotResponse(userMessage) {
  const lowerMessage = userMessage.toLowerCase();

  for (const [, data] of Object.entries(knowledgeBase)) {
    for (const keyword of data.keywords) {
      if (new RegExp(`\\b${keyword}\\b`, 'i').test(lowerMessage)) {
        return {
          response: data.response,
          chips: data.chips
        };
      }
    }
  }

  return defaultResponse;
}

function saveHistory() {
  localStorage.setItem('tmv_chat_messages', JSON.stringify(messageHistory));
  updateSidebarHistory();
}

async function saveMessageToDb(message, sender) {
  if (!currentUser) return; // Only save if user is logged in

  try {
    await fetch('http://127.0.0.1:5000/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_id: currentUser.id, // Links message to the logged-in user
        message: message,
        sender: sender
      })
    });
  } catch (err) {
    console.error("Failed to save message to database:", err);
  }
}

async function loadChatHistory(userId) {
  try {
    const response = await fetch(`http://127.0.0.1:5000/api/history/${userId}`);
    const history = await response.json();

    const chatMessages = window.chatMessagesRef;
    chatMessages.innerHTML = ''; // Clear current screen

    history.forEach(chat => {
      addMessage(chat.message, chat.sender);
    });
  } catch (err) {
    console.error("Failed to load history:", err);
  }
}

async function updateSidebarHistory() {
  const historyList = document.getElementById('historyList');
  if (!historyList || !currentUser) return;

  try {
    // Fetch from Flask API instead of localStorage
    const response = await fetch(`http://127.0.0.1:5000/api/history/${currentUser.id}`);
    const history = await response.json();
    
    // Filter to only show user questions in the sidebar
    const userMessages = history.filter(msg => msg.sender === 'user');

    if (userMessages.length === 0) {
      historyList.innerHTML = '<p class="text-gray-500 text-sm p-4">No chat history yet</p>';
      return;
    }

    historyList.innerHTML = '';
    userMessages.forEach(msg => {
      const item = document.createElement('div');
      item.className = 'history-item';
      item.textContent = msg.message; // Use .message to match your SQL
      
      item.addEventListener('click', () => {
        const userInput = document.getElementById('userInput');
        userInput.value = msg.message;
        userInput.focus();
      });
      historyList.appendChild(item);
    });
  } catch (err) {
    console.error("Error updating sidebar:", err);
  }
}

async function handleAuthSubmit(e) {
  e.preventDefault();
  
  const isLogin = !document.getElementById('loginForm').classList.contains('hidden');
  const errorElement = document.getElementById('authError');
  hideAuthError();

  // 1. Prepare the data based on whether it's login or register
  let payload = {};
  let endpoint = isLogin ? 'login' : 'register';

  if (isLogin) {
    payload = {
      email: document.getElementById('loginEmail').value.trim(),
      password: document.getElementById('loginPassword').value
    };
  } else {
    payload = {
      name: document.getElementById('registerName').value.trim(),
      email: document.getElementById('registerEmail').value.trim(),
      password: document.getElementById('registerPassword').value
    };
  }

  try {
    // 2. Send the data to your Python Flask server
    const response = await fetch(`http://127.0.0.1:5000/api/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (!response.ok) {
      showAuthError(errorElement, result.error || 'Something went wrong');
      return;
    }

    // 3. Success! Store the user object (which now includes the ID from MySQL)
    currentUser = result; 
    closeModal();
    document.getElementById('authToggle').innerHTML = '👤'; // Change icon to user
    document.getElementById('authToggle').title = `Logged in as ${currentUser.name}`;
    alert(`Welcome, ${currentUser.name}!`);
    
    // Load their specific history from the DB
    loadChatHistory(currentUser.id); // This pulls the history from MySQL

  } catch (err) {
    showAuthError(errorElement, "Could not connect to the server.");
  }
}

function handleLogout(e) {
  if (e) e.preventDefault();
  currentUser = null;
  document.getElementById('loginEmail').value = '';
  document.getElementById('loginPassword').value = '';
  document.getElementById('registerName').value = '';
  document.getElementById('registerEmail').value = '';
  document.getElementById('registerPassword').value = '';
  document.getElementById('registerConfirmPassword').value = '';
  closeModal();
  alert('Logged out successfully.');
}

function openAuthModal() {
  const authModal = window.authModalRef;
  authModal.classList.remove('hidden');
  document.body.classList.add('modal-open');
  hideAuthError();
  
  if (currentUser) {
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('registerForm').classList.add('hidden');
    document.getElementById('logoutBtn').style.display = 'block';
    document.getElementById('authTitle').textContent = `Hello, ${currentUser.name}`;
  } else {
    document.getElementById('loginForm').classList.remove('hidden');
    document.getElementById('registerForm').classList.add('hidden');
    document.getElementById('logoutBtn').style.display = 'none';
    document.getElementById('authTitle').textContent = 'Login';
  }
}

function closeModal() {
  const authModal = window.authModalRef;
  authModal.classList.add('hidden');
  document.body.classList.remove('modal-open');
  hideAuthError();
}

function showAuthError(errorElement, message, isSuccess = false) {
  errorElement.textContent = message;
  errorElement.style.display = 'block';
  errorElement.style.color = isSuccess ? '#10b981' : '#fc8181';
  errorElement.style.fontSize = '14px';
  errorElement.style.marginBottom = '12px';
  errorElement.style.padding = '10px';
  errorElement.style.borderRadius = '6px';
  errorElement.style.backgroundColor = isSuccess ? 'rgba(16, 185, 129, 0.1)' : 'rgba(248, 113, 113, 0.1)';
}

function hideAuthError() {
  const authError = document.getElementById('authError');
  if (authError) authError.style.display = 'none';
}

function switchToRegister(e) {
  if (e) e.preventDefault();
  document.getElementById('loginForm').classList.add('hidden');
  document.getElementById('registerForm').classList.remove('hidden');
  document.getElementById('authTitle').textContent = 'Register';
  hideAuthError();
}

function switchToLogin(e) {
  if (e) e.preventDefault();
  document.getElementById('registerForm').classList.add('hidden');
  document.getElementById('loginForm').classList.remove('hidden');
  document.getElementById('authTitle').textContent = 'Login';
  hideAuthError();
}

function toggleSidebar() {
  const chatHistorySidebar = window.chatHistorySidebarRef;
  const sidebarOverlay = window.sidebarOverlayRef;

  chatHistorySidebar.classList.toggle('active');
  sidebarOverlay.classList.toggle('active');

  if (chatHistorySidebar.classList.contains('active')) {
    document.body.classList.add('sidebar-open');
  } else {
    document.body.classList.remove('sidebar-open');
  }
}

function clearChatHistory() {
  messageHistory = [];
  localStorage.removeItem('tmv_chat_messages');
  updateSidebarHistory();
  const chatMessages = window.chatMessagesRef;
  if (chatMessages) {
    chatMessages.innerHTML = '';
  }
  setTimeout(() => {
    const initResponse = knowledgeBase.greeting;
    addMessage(initResponse.response, 'bot', initResponse.chips);
    messageHistory.push({ sender: 'bot', text: initResponse.response, chips: initResponse.chips });
    saveHistory();
  }, 300);
}

async function initChatbot() {
  const chatMessages = document.getElementById('chatMessages');
  const userInput = document.getElementById('userInput');
  const sendBtn = document.getElementById('sendBtn');
  const authModal = document.getElementById('authModal');
  const authToggle = document.getElementById('authToggle');
  const closeAuthModal = document.getElementById('closeAuthModal');
  const sidebarToggle = document.getElementById('sidebarToggle');
  const chatHistorySidebar = document.getElementById('chatHistorySidebar');
  const closeSidebar = document.getElementById('closeSidebar');
  const clearHistory = document.getElementById('clearHistory');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const chatPlaceholder = document.getElementById('chatPlaceholder');

  window.chatMessagesRef = chatMessages;
  window.userInputRef = userInput;
  window.sendBtnRef = sendBtn;
  window.authModalRef = authModal;
  window.chatHistorySidebarRef = chatHistorySidebar;
  window.sidebarOverlayRef = sidebarOverlay;

  sendBtn.addEventListener('click', handleSendMessage);
  userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  });

  authToggle.addEventListener('click', openAuthModal);
  closeAuthModal.addEventListener('click', closeModal);
  authModal.addEventListener('click', (e) => {
    if (e.target === authModal) closeModal();
  });

  sidebarToggle.addEventListener('click', toggleSidebar);
  closeSidebar.addEventListener('click', toggleSidebar);
  sidebarOverlay.addEventListener('click', toggleSidebar);
  clearHistory.addEventListener('click', clearChatHistory);

  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', handleLogout);
    logoutBtn.style.display = 'none';
  }

  const authForm = document.getElementById('authForm');
  if (authForm) {
    authForm.addEventListener('submit', handleAuthSubmit);
  }

  if (chatPlaceholder) {
    chatPlaceholder.remove();
  }

  setTimeout(() => {
    const initResponse = knowledgeBase.greeting;
    addMessage(initResponse.response, 'bot', initResponse.chips);
  }, 500);

  userInput.focus();
}

function togglePasswordVisibility(inputId, btn) {
  const input = document.getElementById(inputId);
  if (input.type === 'password') {
    input.type = 'text';
    btn.textContent = '🙈';
  } else {
    input.type = 'password';
    btn.textContent = '👁';
  }
}

document.addEventListener('DOMContentLoaded', initChatbot);
document.addEventListener('DOMContentLoaded', initChatbot);
