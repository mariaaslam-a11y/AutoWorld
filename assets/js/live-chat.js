// Live Chat Widget
window.AutoWorldLiveChat = (function() {
  let isChatOpen = false;
  let isMinimized = false;

  function init() {
    createChatWidget();
  }

  function createChatWidget() {
    // Create chat widget HTML
    const chatHTML = `
      <div class="live-chat-widget" id="liveChatWidget">
        <div class="chat-window" id="chatWindow">
          <div class="chat-header">
            <h4>
              <i class="bi bi-headset me-2"></i>
              Customer Support
            </h4>
            <div class="controls">
              <button onclick="window.AutoWorldLiveChat.minimizeChat()" title="Minimize">
                <i class="bi bi-dash"></i>
              </button>
              <button onclick="window.AutoWorldLiveChat.closeChat()" title="Close">
                <i class="bi bi-x"></i>
              </button>
            </div>
          </div>
          <div class="chat-body">
            <div class="chat-messages" id="chatMessages">
              <div class="chat-message support">
                <div class="avatar">
                  <i class="bi bi-person-fill"></i>
                </div>
                <div class="message-content">
                  Hello! How can we help you today? 🚗
                </div>
              </div>
              <div class="chat-message support">
                <div class="avatar">
                  <i class="bi bi-person-fill"></i>
                </div>
                <div class="message-content">
                  Please call our support team for immediate assistance.
                </div>
              </div>
              <div class="support-info">
                <h5>
                  <i class="bi bi-telephone-fill me-2"></i>
                  Support Contact
                </h5>
                <p>
                  <strong>Phone:</strong> 
                  <span class="phone">+92-300-1234567</span>
                </p>
                <p>
                  <strong>Hours:</strong> Mon-Sat, 9AM-6PM
                </p>
                <p>
                  <strong>Response Time:</strong> Within 2 hours
                </p>
                <p>
                  <strong>Email:</strong> support@autoworld.com
                </p>
              </div>
            </div>
            <div class="chat-input-container">
              <input 
                type="text" 
                class="chat-input" 
                id="chatInput" 
                placeholder="Type your message..."
                maxlength="500"
              >
              <button class="chat-send-button" id="chatSendButton" onclick="window.AutoWorldLiveChat.sendMessage()">
                <i class="bi bi-send"></i>
              </button>
            </div>
          </div>
        </div>
        <button class="chat-button" onclick="window.AutoWorldLiveChat.toggleChat()" title="Live Chat">
          <i class="bi bi-chat-dots-fill"></i>
        </button>
      </div>
    `;

    // Add chat widget to body
    document.body.insertAdjacentHTML('beforeend', chatHTML);
    
    // Add notification badge
    addNotificationBadge();
    
    // Setup input event listeners
    setupInputListeners();
  }

  function addNotificationBadge() {
    const chatButton = document.querySelector('.chat-button');
    if (chatButton && !chatButton.querySelector('.notification-badge')) {
      const badge = document.createElement('div');
      badge.className = 'notification-badge';
      badge.innerHTML = '1';
      badge.style.cssText = `
        position: absolute;
        top: -5px;
        right: -5px;
        background: #ff4757;
        color: white;
        border-radius: 50%;
        width: 20px;
        height: 20px;
        font-size: 12px;
        font-weight: bold;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: pulse 2s infinite;
      `;
      chatButton.style.position = 'relative';
      chatButton.appendChild(badge);
    }
  }

  function toggleChat() {
    const chatWindow = document.getElementById('chatWindow');
    const chatButton = document.querySelector('.chat-button');
    const badge = chatButton.querySelector('.notification-badge');
    
    if (isChatOpen) {
      closeChat();
    } else {
      openChat();
    }
  }

  function openChat() {
    const chatWindow = document.getElementById('chatWindow');
    const chatButton = document.querySelector('.chat-button');
    const badge = chatButton.querySelector('.notification-badge');
    
    chatWindow.style.display = 'flex';
    isChatOpen = true;
    isMinimized = false;
    
    // Remove notification badge when chat is opened
    if (badge) {
      badge.remove();
    }
    
    // Change button icon
    chatButton.innerHTML = '<i class="bi bi-x"></i>';
    
    // Add typing indicator after a delay
    setTimeout(() => {
      if (isChatOpen && !isMinimized) {
        addTypingIndicator();
      }
    }, 2000);
  }

  function closeChat() {
    const chatWindow = document.getElementById('chatWindow');
    const chatButton = document.querySelector('.chat-button');
    
    chatWindow.style.display = 'none';
    isChatOpen = false;
    isMinimized = false;
    
    // Restore button icon
    chatButton.innerHTML = '<i class="bi bi-chat-dots-fill"></i>';
  }

  function minimizeChat() {
    const chatWindow = document.getElementById('chatWindow');
    
    if (isMinimized) {
      chatWindow.classList.remove('minimized');
      isMinimized = false;
    } else {
      chatWindow.classList.add('minimized');
      isMinimized = true;
    }
  }

  function addTypingIndicator() {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages || isMinimized) return;
    
    const typingHTML = `
      <div class="chat-message support" id="typingIndicator">
        <div class="avatar">
          <i class="bi bi-person-fill"></i>
        </div>
        <div class="message-content">
          <div class="typing-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    `;
    
    chatMessages.insertAdjacentHTML('beforeend', typingHTML);
    scrollToBottom();
    
    // Remove typing indicator after 3 seconds
    setTimeout(() => {
      const indicator = document.getElementById('typingIndicator');
      if (indicator) {
        indicator.remove();
      }
    }, 3000);
  }

  function setupInputListeners() {
    const chatInput = document.getElementById('chatInput');
    const sendButton = document.getElementById('chatSendButton');
    
    if (!chatInput || !sendButton) return;
    
    // Send message on Enter key
    chatInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        sendMessage();
      }
    });
    
    // Enable/disable send button based on input
    chatInput.addEventListener('input', function() {
      sendButton.disabled = !this.value.trim();
    });
  }

  function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');
    
    if (!chatInput || !chatMessages) return;
    
    const message = chatInput.value.trim();
    if (!message) return;
    
    // Add user message
    const userMessageHTML = `
      <div class="chat-message user">
        <div class="message-content">
          ${escapeHtml(message)}
        </div>
      </div>
    `;
    
    chatMessages.insertAdjacentHTML('beforeend', userMessageHTML);
    
    // Clear input
    chatInput.value = '';
    document.getElementById('chatSendButton').disabled = true;
    
    // Scroll to bottom
    scrollToBottom();
    
    // Show typing indicator and auto response
    setTimeout(() => {
      showAutoResponse(message);
    }, 1000);
  }

  function showAutoResponse(userMessage) {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;
    
    // Add typing indicator
    addTypingIndicator();
    
    // Remove typing indicator and add response after 2 seconds
    setTimeout(() => {
      const indicator = document.getElementById('typingIndicator');
      if (indicator) {
        indicator.remove();
      }
      
      const response = getAutoResponse(userMessage);
      const supportMessageHTML = `
        <div class="chat-message support">
          <div class="avatar">
            <i class="bi bi-person-fill"></i>
          </div>
          <div class="message-content">
            ${response}
          </div>
        </div>
      `;
      
      chatMessages.insertAdjacentHTML('beforeend', supportMessageHTML);
      scrollToBottom();
    }, 2000);
  }

  function getAutoResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    if (message.includes('hello') || message.includes('hi')) {
      return "Hello! Thank you for contacting AutoWorld support. How can I assist you today?";
    } else if (message.includes('price') || message.includes('cost') || message.includes('rate')) {
      return "For pricing information, please check our catalogue page or call us at +92-300-1234567 for detailed quotes.";
    } else if (message.includes('booking') || message.includes('book') || message.includes('reserve')) {
      return "You can book cars directly through our website. Visit the catalogue page and click 'Book' on any car, or call us for assistance.";
    } else if (message.includes('contact') || message.includes('phone') || message.includes('call')) {
      return "You can reach our support team at +92-300-1234567. We're available Mon-Sat, 9AM-6PM.";
    } else if (message.includes('delivery') || message.includes('shipping')) {
      return "We offer home delivery services. For delivery details and timing, please call our support team.";
    } else if (message.includes('payment') || message.includes('pay') || message.includes('cash')) {
      return "We accept multiple payment methods including cash on delivery, bank transfer, and online payments. Details available during checkout.";
    } else if (message.includes('warranty') || message.includes('guarantee')) {
      return "All our cars come with manufacturer warranty. For specific warranty details, please contact our sales team.";
    } else {
      return "Thank you for your message. For immediate assistance, please call our support team at +92-300-1234567. Our team is available to help you!";
    }
  }

  function scrollToBottom() {
    const chatMessages = document.getElementById('chatMessages');
    if (chatMessages) {
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function showNotification(message) {
    if (isChatOpen) return;
    
    addNotificationBadge();
    
    // Create floating notification
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed;
      bottom: 90px;
      right: 20px;
      background: #25D366;
      color: white;
      padding: 12px 20px;
      border-radius: 25px;
      box-shadow: 0 4px 15px rgba(37, 211, 102, 0.3);
      font-size: 14px;
      z-index: 10000;
      animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 4000);
  }

  // Public API
  return {
    init: init,
    toggleChat: toggleChat,
    openChat: openChat,
    closeChat: closeChat,
    minimizeChat: minimizeChat,
    sendMessage: sendMessage,
    showNotification: showNotification
  };
})();

// Initialize chat when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  if (window.AutoWorldLiveChat) {
    window.AutoWorldLiveChat.init();
  }
});

// Add typing dots animation
const style = document.createElement('style');
style.textContent = `
  .typing-dots {
    display: flex;
    gap: 4px;
    padding: 8px 0;
  }
  
  .typing-dots span {
    width: 8px;
    height: 8px;
    background: #999;
    border-radius: 50%;
    animation: typing 1.4s infinite;
  }
  
  .typing-dots span:nth-child(2) {
    animation-delay: 0.2s;
  }
  
  .typing-dots span:nth-child(3) {
    animation-delay: 0.4s;
  }
  
  @keyframes typing {
    0%, 60%, 100% {
      transform: translateY(0);
    }
    30% {
      transform: translateY(-10px);
    }
  }
  
  @keyframes slideInRight {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes pulse {
    0% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.1);
    }
    100% {
      transform: scale(1);
    }
  }
`;
document.head.appendChild(style);
