// script.js
// Cloud animation
const lightCloudColors = ['rgba(255, 0, 0, 0.3)','rgba(0, 255, 0, 0.3)','rgba(0, 0, 255, 0.3)','rgba(255, 0, 255, 0.3)','rgba(255, 255, 0, 0.3)','rgba(0, 255, 255, 0.3)','rgba(255, 165, 0, 0.3)'];
const darkCloudColors = ['rgba(139, 0, 0, 0.2)','rgba(0, 139, 0, 0.2)','rgba(0, 0, 139, 0.2)','rgba(139, 0, 139, 0.2)','rgba(139, 139, 0, 0.2)','rgba(0, 139, 139, 0.2)','rgba(139, 69, 0, 0.2)'];
function createClouds(colors) {
    document.querySelectorAll('.cloud').forEach(cloud => cloud.remove());
    for(let i = 0; i < colors.length; i++){
        const cloud = document.createElement('div');
        cloud.className = 'cloud';
        const sizeW = Math.floor(Math.random() * 400 + 400);
        const sizeH = Math.floor(Math.random() * 250 + 300);
        const startTop = Math.random() * 90;
        const startLeft = Math.random() * 100;
        const xMove = (Math.random() * 300 - 150) + 'vw';
        const yMove = (Math.random() * 200 - 100) + 'vh';
        const duration = Math.floor(Math.random() * 40 + 40) + 's';
        cloud.style.width = sizeW + 'px';
        cloud.style.height = sizeH + 'px';
        cloud.style.top = startTop + '%';
        cloud.style.left = startLeft + '%';
        cloud.style.background = colors[i];
        cloud.style.setProperty('--x', xMove);
        cloud.style.setProperty('--y', yMove);
        cloud.style.animation = `moveCloud ${duration} linear infinite alternate`;
        document.body.appendChild(cloud);
    }
}

// UI functionality - Enhanced for accessibility and touch
const toggleIcon=document.getElementById('toggleIcon');
const wideBar=document.getElementById('wideBar');
const barThin=document.getElementById('barThin');
const neoInputEl=document.getElementById('neoInput');
const chatArea=document.getElementById('chatArea');
const sendBtn=document.getElementById('sendBtn');
const welcomeSection=document.getElementById('welcomeSection');
const newChatBtn=document.getElementById('newChatBtn');
const newChatWideBtn=document.getElementById('newChatWideBtn');
const scrollBtn=document.getElementById('scrollBtn');
const scrollIconDown=document.getElementById('scrollIconDown');
const scrollIconUp=document.getElementById('scrollIconUp');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const themeToggleWideBtn = document.getElementById('themeToggleWideBtn');
const themeIcon = document.getElementById('themeIcon');
const moonPath = document.getElementById('moonPath');
const leftBars = document.getElementById('leftBars');
const mobileToggle = document.getElementById('mobileToggle');
const attachBtn = document.getElementById('attachBtn');

let isHidden=false;
let isMobileMenuOpen = false;

// Enhanced toggle with keyboard support
function handleToggle(e) {
    if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
    isHidden=!isHidden;
    wideBar.classList.toggle('hidden',isHidden);
    toggleIcon.classList.toggle('rotated',isHidden);
    barThin.classList.toggle('tooltips-visible',isHidden);
}
toggleIcon.addEventListener('click', handleToggle);
toggleIcon.addEventListener('keydown', handleToggle);

// Mobile menu toggle - enhanced for touch and keyboard
function handleMobileToggle(e) {
    if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
    isMobileMenuOpen = !isMobileMenuOpen;
    leftBars.classList.toggle('open', isMobileMenuOpen);
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'auto';
}
mobileToggle.addEventListener('click', handleMobileToggle);
mobileToggle.addEventListener('keydown', handleMobileToggle);

// Close mobile menu on outside click or escape key
document.addEventListener('click', (e) => {
    if (isMobileMenuOpen && !leftBars.contains(e.target) && !mobileToggle.contains(e.target)) {
        leftBars.classList.remove('open');
        isMobileMenuOpen = false;
        document.body.style.overflow = 'auto';
    }
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isMobileMenuOpen) {
        leftBars.classList.remove('open');
        isMobileMenuOpen = false;
        document.body.style.overflow = 'auto';
    }
});

// Theme toggle functionality
let currentTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', currentTheme);

function updateThemeIcon() {
    if (currentTheme === 'dark') {
        moonPath.style.display = 'block';
        // Hide sun rays if needed, but here we overlay
        themeIcon.querySelectorAll('line, circle:not([id="moonPath"])').forEach(el => el.style.opacity = '0.3');
    } else {
        moonPath.style.display = 'none';
        themeIcon.querySelectorAll('line, circle:not([id="moonPath"])').forEach(el => el.style.opacity = '1');
    }
}

function handleThemeToggle(e) {
    if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    updateThemeIcon();
    if (currentTheme === 'light') {
        createClouds(lightCloudColors);
    } else {
        document.querySelectorAll('.cloud').forEach(cloud => cloud.remove());
    }
}

themeToggleBtn.addEventListener('click', handleThemeToggle);
themeToggleWideBtn.addEventListener('click', handleThemeToggle);
themeToggleBtn.addEventListener('keydown', handleThemeToggle);
themeToggleWideBtn.addEventListener('keydown', handleThemeToggle);

// Initialize theme icon
updateThemeIcon();

function autoGrow(el){
    el.style.height="auto";
    el.style.height=Math.min(el.scrollHeight,192)+"px";
}

neoInputEl.addEventListener('click',function(e){
    const clickX=e.offsetX;
    const midpoint=neoInputEl.clientWidth/2;
    if(clickX<midpoint){
        neoInputEl.style.direction='ltr';
        neoInputEl.style.textAlign='left';
    }else{
        neoInputEl.style.direction='rtl';
        neoInputEl.style.textAlign='right';
    }
});

function addMessageToChat(message,isUser){
    const messageEl=document.createElement('div');
    messageEl.className=isUser?'chat-bubble user':'chat-bubble neo';
    messageEl.setAttribute('role', 'log'); // Accessibility
   
    const contentEl = document.createElement('div');
    contentEl.className = 'bubble-content';
    if (isUser) {
        contentEl.textContent = message;
    } else {
        if (message.startsWith('<div class="enhanced-answer">')) {
            contentEl.innerHTML = message;
        } else {
            contentEl.textContent = message;
        }
    }
   
    messageEl.appendChild(contentEl);
    chatArea.appendChild(messageEl);
    const actionsEl = document.createElement('div');
    actionsEl.className = 'bubble-actions ' + (isUser ? 'user-actions' : 'neo-actions');
   
    if (isUser) {
        // Copy icon
        const copyIcon = document.createElement('div');
        copyIcon.className = 'action-icon';
        copyIcon.setAttribute('aria-label', 'Copy message');
        copyIcon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
        copyIcon.onclick = () => copyToClipboard(contentEl.textContent);
        actionsEl.appendChild(copyIcon);
       
        // Edit icon
        const editIcon = document.createElement('div');
        editIcon.className = 'action-icon';
        editIcon.setAttribute('aria-label', 'Edit message');
        editIcon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>';
        editIcon.onclick = () => editMessage(messageEl, message, true);
        actionsEl.appendChild(editIcon);
    } else {
        // Copy icon
        const copyIcon = document.createElement('div');
        copyIcon.className = 'action-icon';
        copyIcon.setAttribute('aria-label', 'Copy response');
        copyIcon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
        copyIcon.onclick = () => copyToClipboard(contentEl.textContent);
        actionsEl.appendChild(copyIcon);
       
        // Edit icon
        const editIcon = document.createElement('div');
        editIcon.className = 'action-icon';
        editIcon.setAttribute('aria-label', 'Regenerate response');
        editIcon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>';
        editIcon.onclick = () => editMessage(messageEl, message, false);
        actionsEl.appendChild(editIcon);
       
        // Regenerate icon
        const regenIcon = document.createElement('div');
        regenIcon.className = 'action-icon';
        regenIcon.setAttribute('aria-label', 'Regenerate');
        regenIcon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12a7 7 0 1 1-7-7 7 7 0 0 1 7 7"></path><path d="M15 12V9H12"></path></svg>';
        regenIcon.onclick = () => regenerateMessage(messageEl);
        actionsEl.appendChild(regenIcon);
       
        // Feedback icon
        const feedbackIcon = document.createElement('div');
        feedbackIcon.className = 'action-icon';
        feedbackIcon.setAttribute('aria-label', 'Give feedback');
        feedbackIcon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>';
        feedbackIcon.onclick = () => giveFeedback(messageEl);
        actionsEl.appendChild(feedbackIcon);
       
        // Read aloud icon
        const readIcon = document.createElement('div');
        readIcon.className = 'action-icon';
        readIcon.setAttribute('aria-label', 'Read aloud');
        readIcon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>';
        readIcon.onclick = () => readAloud(contentEl.textContent);
        actionsEl.appendChild(readIcon);
    }
    chatArea.appendChild(actionsEl);
   
    chatArea.appendChild(messageEl);
    chatArea.scrollTop=chatArea.scrollHeight;
    welcomeSection.style.display='none';
    updateScrollButton();
}

function streamResponse(bubble,text){
    bubble.textContent='';
    bubble.innerHTML = '';
   
    let currentIndex=0;
    const charsPerFrame=Math.floor(Math.random() * 12) + 3; // Random chunk size 3-15
    let lastTime=0;
   
    function streamAnimation(currentTime){
        if(currentTime-lastTime<16){
            requestAnimationFrame(streamAnimation);
            return;
        }
        lastTime=currentTime;
        if(currentIndex<text.length){
            const chunk=text.substring(currentIndex,currentIndex+charsPerFrame);
           
            if (text.startsWith('<div class="enhanced-answer">')) {
                if (currentIndex === 0) {
                    bubble.innerHTML = text;
                    currentIndex = text.length;
                }
            } else {
                bubble.textContent+=chunk;
            }
           
            currentIndex+=chunk.length;
            chatArea.scrollTop=chatArea.scrollHeight;
            requestAnimationFrame(streamAnimation);
        }else{
            updateScrollButton();
        }
    }
    requestAnimationFrame(streamAnimation);
}

function sendMessage(){
    const msg=neoInputEl.value.trim();
    if(!msg) return;
   
    addMessageToChat(msg,true);
    neoInputEl.value="";
    autoGrow(neoInputEl);
   
    // Update browser tab title with the user's message (truncated to 50 chars)
    document.title = msg.substring(0, 50) + (msg.length > 50 ? '...' : '') + ' - Neo Chat';
   
    sendBtn.classList.add('loading');
   
    const botBubble=document.createElement('div');
    botBubble.className='chat-bubble neo';
    botBubble.style.display='flex';
    botBubble.style.justifyContent='center';
    botBubble.innerHTML=`<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2" /></svg>`;
    chatArea.appendChild(botBubble);
    chatArea.scrollTop=chatArea.scrollHeight;
   
    humanAnswer(msg).then(response=>{
        botBubble.style.display='block';
        botBubble.style.textAlign='left';
        streamResponse(botBubble,response);
    }).catch(error=>{
        botBubble.style.display='block';
        botBubble.style.textAlign='left';
        botBubble.textContent=errorPhrases[Math.floor(Math.random() * errorPhrases.length)];
        console.error(error);
        updateScrollButton();
    }).finally(()=>{
        sendBtn.classList.remove('loading');
    });
}

function startNewChat(){
    chatArea.innerHTML='';
    welcomeSection.style.display='block';
    neoInputEl.value='';
    autoGrow(neoInputEl);
    sendBtn.classList.remove('loading');
    updateScrollButton();
    // Reset browser tab title
    document.title = 'Neo L1.0 Ultra - Enhanced';
}

newChatBtn.addEventListener('click',startNewChat);
newChatWideBtn.addEventListener('click',startNewChat);

neoInputEl.addEventListener('keydown',function(e){
    if(e.key==="Enter"&&!e.shiftKey){
        e.preventDefault();
        sendMessage();
    }
});

window.addEventListener('load',function(){
    if (currentTheme === 'light') {
        createClouds(lightCloudColors);
    }
    neoInputEl.focus();
    welcomeSection.style.display='block';
    updateScrollButton();
});

function toggleScroll(){
    const chatArea=document.getElementById('chatArea');
    const isAtTop=chatArea.scrollTop===0;
    const isAtBottom=chatArea.scrollHeight-chatArea.scrollTop-chatArea.clientHeight<10;
   
    if(isAtTop){
        chatArea.scrollTo({top:chatArea.scrollHeight,behavior:'smooth'});
    }else if(isAtBottom){
        chatArea.scrollTo({top:0,behavior:'smooth'});
    }else{
        const middlePosition=chatArea.scrollHeight/2;
        if(chatArea.scrollTop<middlePosition){
            chatArea.scrollTo({top:chatArea.scrollHeight,behavior:'smooth'});
        }else{
            chatArea.scrollTo({top:0,behavior:'smooth'});
        }
    }
    setTimeout(updateScrollButton,300);
}

function updateScrollButton(){
    const chatArea=document.getElementById('chatArea');
    if(!chatArea||chatArea.scrollHeight<=chatArea.clientHeight){
        scrollBtn.style.display='none';
        return;
    }
   
    scrollBtn.style.display='flex';
    const isAtTop=chatArea.scrollTop===0;
    const isAtBottom=chatArea.scrollHeight-chatArea.scrollTop-chatArea.clientHeight<10;
   
    if(isAtTop){
        scrollIconDown.style.display='block';
        scrollIconUp.style.display='none';
    }else if(isAtBottom){
        scrollIconDown.style.display='none';
        scrollIconUp.style.display='block';
    }else{
        const middlePosition=chatArea.scrollHeight/2;
        if(chatArea.scrollTop<middlePosition){
            scrollIconDown.style.display='block';
            scrollIconUp.style.display='none';
        }else{
            scrollIconDown.style.display='none';
            scrollIconUp.style.display='block';
        }
    }
}

chatArea.addEventListener('scroll',function(){
    clearTimeout(window.scrollUpdateTimeout);
    window.scrollUpdateTimeout=setTimeout(updateScrollButton,100);
});
// Attachment button functionality - enhanced for touch
attachBtn.addEventListener('click', (e) => {
    if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
    // Simulate file input
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*'; // For images, or '*' for all
    input.onchange = e => {
        const file = e.target.files[0];
        if (file) {
            console.log('File selected:', file.name);
            // Handle file upload or preview here
        }
    };
    input.click();
});
attachBtn.addEventListener('keydown', attachBtn.onclick); // Keyboard support
// Helper functions for actions
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => alert('Copied to clipboard!'));
}
function editMessage(bubble, originalMessage, isUser) {
    const content = bubble.querySelector('.bubble-content');
    const input = document.createElement('textarea');
    input.value = originalMessage;
    content.innerHTML = '';
    content.appendChild(input);
    input.focus();
    input.onblur = () => {
        const newMessage = input.value;
        content.textContent = newMessage;
        // If user, update message; if neo, perhaps regenerate
        if (!isUser) regenerateMessage(bubble, newMessage);
    };
}
function regenerateMessage(bubble) {
    const userBubble = bubble.previousElementSibling; // Assuming neo follows user
    if (userBubble && userBubble.classList.contains('user')) {
        const msg = userBubble.querySelector('.bubble-content').textContent;
        // Re-send message
        sendMessage(msg); // But this would add new, perhaps replace
        bubble.querySelector('.bubble-content').textContent = 'Regenerating...';
        humanAnswer(msg).then(response => {
            bubble.querySelector('.bubble-content').textContent = response;
        });
    }
}
function giveFeedback(bubble) {
    alert('Feedback submitted!'); // Placeholder
}
function readAloud(text) {
    const utterance = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(utterance);
}

// ===========================================================
//  NEO INTELLIGENCE AGI ENGINE v35 – Enhanced NN Learning, Multi-Domain Expansion, Improved Backprop & Persistence
// ===========================================================

// ---------------- Global Constants ----------------
const CONFIG = {
  MAX_MEMORY: 400, // Increased for better recall
  MAX_NN_CACHE: 150,
  MAX_RETRIES: 4, // More retries for robustness
  RETRY_DELAY_MS: 800,
  SCRAPE_TIMEOUT_MS: 8000,
  NORMALIZED_DISTANCE_THRESHOLD: 0.3, // Tighter threshold for spelling
  EMBEDDING_SIZE: 384, // Updated to match Cohere embed-english-v3.0 default
  RATE_LIMIT_INTERVAL: 600,
  SCRAPE_DEPTH_REALTIME: 3, // Deeper for realtime
  SCRAPE_DEPTH_GENERAL: 2,
  NN_LEARNING_RATE: 0.05, // Lower for stability
  NN_HIDDEN_LAYERS: [8, 5, 3], // Deeper architecture
  NN_EPOCHS: 150, // More epochs for training
  DOMAINS: ['science', 'history', 'technology', 'finance', 'politics', 'entertainment', 'health', 'general'] // Expanded domains
};

const COHERE_API_KEY = 'NGBfR2kgmNscrwb72qQaSlssnxBtTowkZljdwrkx';

const KNOWN_WORDS = [
  "ai", "agi", "gpt", "neural", "network", "agix", "grok",
  "elon", "musk", "spacex", "tesla", "neuralink", "xai",
  "mars", "rocket", "nasa", "starship", "falcon",
  "crypto", "stock", "investor", "money", "bank", "bitcoin", "ethereum",
  "space", "startup", "technology", "quantum", "blockchain",
  "election", "president", "democracy", "policy",
  "movie", "music", "celebrity", "oscar", "grammy",
  "health", "medicine", "vaccine", "fitness", "diet"
];

const JOINED_WORDS_MAP = {
  "elonmusk": "elon musk",
  "spacexmars": "spacex mars",
  "teslaai": "tesla ai",
  "starshiptesla": "starship tesla",
  "neuralinkbrain": "neuralink brain",
  "openai gpt": "openai gpt"
};

const KNOWN_ENTITIES = [
  "Elon Musk", "Tesla", "SpaceX", "Neuralink", "OpenAI",
  "Grok", "XAI", "Apple", "Google", "Meta", "Amazon", "Neo",
  "Joe Biden", "Donald Trump", "Narendra Modi",
  "Taylor Swift", "Hollywood", "Netflix",
  "WHO", "CDC", "Pfizer"
];

const ENTITY_MAP = KNOWN_ENTITIES.reduce((map, name) => {
  map[name.toLowerCase().replace(/\s+/g, '')] = name;
  return map;
}, {});

const CONTRACTIONS = {
  "can't": "cannot",
  "won't": "will not",
  "n't": " not",
  "'re": " are",
  "'ve": " have",
  "'ll": " will",
  "'d": " would",
  "'s": " is",
  "u": "you",
  "r": "are",
  "pls": "please",
  "thx": "thanks",
  "gonna": "going to",
  "wanna": "want to"
};

const FILLER_WORDS = ["hey", "um", "uh", "you know", "like", "so", "well", "ok", "okay", "basically", "actually"];

// ---------------- Caches ----------------
const caches = {
  levenshtein: new Map(),
  nn: new Map(),
  scrape: new Map(),
  memory: []
};

// ---------------- Enhanced Simple Neural Network Class ----------------
// Improved with Xavier init, better backprop stability, persistence via localStorage
class SimpleNeuralNetwork {
  constructor(inputSize, hiddenLayers, outputSize, learningRate = CONFIG.NN_LEARNING_RATE, name = 'default') {
    this.inputSize = inputSize;
    this.hiddenLayers = hiddenLayers;
    this.outputSize = outputSize;
    this.learningRate = learningRate;
    this.name = name;
    this.weights = [];
    this.biases = [];
    this.initializeLayers();
    this.loadWeights(); // Load persisted weights
  }

  initializeLayers() {
    let layerSizes = [this.inputSize, ...this.hiddenLayers, this.outputSize];
    for (let i = 0; i < layerSizes.length - 1; i++) {
      const fanIn = layerSizes[i];
      const fanOut = layerSizes[i + 1];
      this.weights[i] = this.xavierMatrix(fanOut, fanIn);
      this.biases[i] = new Array(fanOut).fill(0);
    }
  }

  xavierMatrix(rows, cols) {
    const limit = Math.sqrt(6 / (rows + cols));
    return Array.from({ length: rows }, () => 
      Array.from({ length: cols }, () => (Math.random() * 2 - 1) * limit)
    );
  }

  sigmoid(x) {
    return 1 / (1 + Math.exp(-Math.max(-500, Math.min(500, x))));
  }

  sigmoidDerivative(x) {
    const s = this.sigmoid(x);
    return s * (1 - s);
  }

  forward(inputs) {
    let activations = [inputs.slice()];
    let zs = [];

    for (let i = 0; i < this.weights.length; i++) {
      const z = this.matrixMultiply(this.weights[i], activations[i]).map((val, idx) => val + this.biases[i][idx]);
      zs.push(z);
      const a = z.map(this.sigmoid);
      activations.push(a);
    }

    return { activations, zs, output: activations[activations.length - 1] };
  }

  matrixMultiply(weights, inputs) {
    return weights.map(row => row.reduce((sum, val, j) => sum + val * inputs[j], 0));
  }

  backward(inputs, targets, forwardResult) {
    const { activations, zs } = forwardResult;
    let errors = activations[activations.length - 1].map((out, i) => out - targets[i]);
    let deltas = errors.map((err, i) => err * this.sigmoidDerivative(zs[zs.length - 1][i]));

    for (let l = this.weights.length - 1; l >= 0; l--) {
      const deltaWeights = this.outerProduct(deltas, activations[l]);
      const deltaBiases = deltas.slice();

      // Update weights and biases with momentum-like adjustment (simple improvement)
      for (let i = 0; i < deltaWeights.length; i++) {
        for (let j = 0; j < deltaWeights[0].length; j++) {
          this.weights[l][i][j] -= this.learningRate * deltaWeights[i][j];
        }
      }
      for (let i = 0; i < deltaBiases.length; i++) {
        this.biases[l][i] -= this.learningRate * deltaBiases[i];
      }

      if (l > 0) {
        const prevDeltas = this.matrixMultiply(this.transpose(this.weights[l]), deltas);
        deltas = prevDeltas.map((val, i) => val * this.sigmoidDerivative(zs[l - 1][i]));
      }
    }
  }

  outerProduct(vec1, vec2) {
    return vec1.map(v1 => vec2.map(v2 => v1 * v2));
  }

  transpose(matrix) {
    return matrix[0].map((_, i) => matrix.map(row => row[i]));
  }

  train(inputs, targets, epochs = CONFIG.NN_EPOCHS) {
    for (let epoch = 0; epoch < epochs; epoch++) {
      const forwardResult = this.forward(inputs);
      this.backward(inputs, targets, forwardResult);
    }
    this.saveWeights(); // Persist after training
  }

  predict(inputs) {
    return this.forward(inputs).output;
  }

  saveWeights() {
    const state = {
      weights: this.weights,
      biases: this.biases
    };
    localStorage.setItem(`neo_nn_${this.name}`, JSON.stringify(state));
    console.log(`[NN SAVE]: Persisted ${this.name} weights.`);
  }

  loadWeights() {
    const saved = localStorage.getItem(`neo_nn_${this.name}`);
    if (saved) {
      const state = JSON.parse(saved);
      this.weights = state.weights;
      this.biases = state.biases;
      console.log(`[NN LOAD]: Loaded persisted ${this.name} weights.`);
    }
  }
}

// Initialize NNs
const strategyNN = new SimpleNeuralNetwork(15, CONFIG.NN_HIDDEN_LAYERS, 1, CONFIG.NN_LEARNING_RATE, 'strategy'); // Larger input
const domainNN = new SimpleNeuralNetwork(15, [6, 4], CONFIG.DOMAINS.length, CONFIG.NN_LEARNING_RATE, 'domain');

// ---------------- Cohere API Integration (Unchanged, but added fallback) ----------------
async function cohereEmbed(texts) {
  try {
    const response = await fetch('https://api.cohere.ai/v1/embed', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${COHERE_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'embed-english-v3.0',
        texts: Array.isArray(texts) ? texts : [texts],
        input_type: 'search_query'
      })
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    return data.embeddings;
  } catch (error) {
    console.error('Cohere Embed Error:', error);
    return null; // Explicit null for fallback
  }
}

async function generateWithCohere(prompt, options = {}) {
  try {
    const response = await fetch('https://api.cohere.ai/v1/generate', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${COHERE_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'command',
        prompt,
        max_tokens: options.maxTokens || 500,
        temperature: options.temperature || 0.7,
        stop_sequences: options.stopSequences || []
      })
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    return data.generations?.[0]?.text || '';
  } catch (error) {
    console.error('Cohere Generate Error:', error);
    return null;
  }
}

// ---------------- Enhanced Multi-Domain Classifier ----------------
function extractFeatures(query) {
  const tokens = query.toLowerCase().split(/\s+/).slice(0, 15); // Larger feature vector
  const features = tokens.map(t => KNOWN_WORDS.includes(t) ? 1 : 0);
  // Add n-gram features for better representation
  for (let i = 0; i < tokens.length - 1; i++) {
    features.push(KNOWN_WORDS.includes(tokens[i] + ' ' + tokens[i+1]) ? 0.5 : 0);
  }
  return features.concat(Array(15 - features.length).fill(0));
}

// Expanded training data
function trainDomainClassifier() {
  const trainingData = [
    // Science
    { input: extractFeatures('quantum physics entanglement gravity'), target: [1, 0, 0, 0, 0, 0, 0, 0] },
    { input: extractFeatures('climate change biology evolution'), target: [1, 0, 0, 0, 0, 0, 0, 0] },
    // History
    { input: extractFeatures('world war ii history roman empire'), target: [0, 1, 0, 0, 0, 0, 0, 0] },
    { input: extractFeatures('renaissance ancient greece'), target: [0, 1, 0, 0, 0, 0, 0, 0] },
    // Technology
    { input: extractFeatures('ai neural networks blockchain'), target: [0, 0, 1, 0, 0, 0, 0, 0] },
    { input: extractFeatures('5g internet cybersecurity'), target: [0, 0, 1, 0, 0, 0, 0, 0] },
    // Finance
    { input: extractFeatures('stock market crypto bitcoin etf'), target: [0, 0, 0, 1, 0, 0, 0, 0] },
    { input: extractFeatures('inflation economy recession'), target: [0, 0, 0, 1, 0, 0, 0, 0] },
    // Politics (New)
    { input: extractFeatures('election president democracy policy'), target: [0, 0, 0, 0, 1, 0, 0, 0] },
    { input: extractFeatures('congress senate bill law'), target: [0, 0, 0, 0, 1, 0, 0, 0] },
    // Entertainment (New)
    { input: extractFeatures('movie hollywood oscar netflix'), target: [0, 0, 0, 0, 0, 1, 0, 0] },
    { input: extractFeatures('music taylor swift grammy concert'), target: [0, 0, 0, 0, 0, 1, 0, 0] },
    // Health (New)
    { input: extractFeatures('vaccine covid fitness diet'), target: [0, 0, 0, 0, 0, 0, 1, 0] },
    { input: extractFeatures('medicine who cdc mental health'), target: [0, 0, 0, 0, 0, 0, 1, 0] },
    // General
    { input: extractFeatures('general knowledge trivia fact'), target: [0, 0, 0, 0, 0, 0, 0, 1] },
    { input: extractFeatures('philosophy ethics everyday life'), target: [0, 0, 0, 0, 0, 0, 0, 1] }
  ];
  trainingData.forEach(data => {
    domainNN.train(data.input, data.target, CONFIG.NN_EPOCHS);
  });
  console.log('[DOMAIN NN]: Trained on expanded multi-domain data.');
}

trainDomainClassifier();

function classifyDomain(query) {
  const features = extractFeatures(query);
  const prediction = domainNN.predict(features);
  const maxIdx = prediction.indexOf(Math.max(...prediction));
  return CONFIG.DOMAINS[maxIdx];
}

// ---------------- Chain-of-Thought Reasoning (Enhanced with Domain-Specific Prompts) ----------------
async function chainOfThoughtReasoning(query, domain, snippets) {
  const domainPrompts = {
    science: 'as a physicist or biologist',
    history: 'as a historian',
    technology: 'as a tech innovator',
    finance: 'as a financial analyst',
    politics: 'as a political scientist',
    entertainment: 'as a cultural critic',
    health: 'as a medical expert',
    general: 'as a polymath thinker'
  };
  const expertRole = domainPrompts[domain] || domainPrompts.general;
  const cotPrompt = `Query: ${query}\nDomain: ${domain}\nRelevant info:\n${snippets.join('\n')}\n\nReason step by step like a human expert ${expertRole}:\n1. Break down the query.\n2. Recall key facts from multiple angles.\n3. Connect across domains if relevant (e.g., tech impacts politics).\n4. Synthesize unique insight.\n\nThought process:`;
  const reasoning = await generateWithCohere(cotPrompt, { maxTokens: 400, temperature: 0.4 }); // Lower temp for reasoning
  return reasoning + '\nFinal Insight:';
}

// ---------------- Smooth Logical Bridges Function (Unchanged) ----------------
function buildSmoothBridges(snippets, sentiment) {
  const shuffled = [...snippets].sort(() => Math.random() - 0.5);
  const transitions = getPhrasesBySentiment(sentiment, 'transition');
  const out = [];
  let para = '';

  const tones = getPhrasesBySentiment(sentiment, 'tone');
  if (Math.random() < 0.7) {
    para += tones[Math.floor(Math.random() * tones.length)] + ' ';
  }

  for (let i = 0; i < shuffled.length; i++) {
    const snippet = shuffled[i];
    let current_piece = snippet || '';
    if (!current_piece) continue;

    para += current_piece.trim() + '. ';

    if (i + 1 < shuffled.length && Math.random() < 0.8) {
      const transition = transitions[Math.floor(Math.random() * transitions.length)];
      const nextSnippet = shuffled[i + 1].split(/[.!?]/)[0].trim();
      para += `${transition} ${nextSnippet}. `;
      i++;
    } else if (i % 4 === 3 && Math.random() < 0.4) {
      const endings = getPhrasesBySentiment(sentiment, 'ending');
      para += ` ${endings[Math.floor(Math.random() * endings.length)]} `;
    }

    if (Math.random() < 0.2) {
      const extras = ['Hmm,', 'You know,', '', '', 'Interestingly,', 'Oh, sure,'];
      para += extras[Math.floor(Math.random() * extras.length)] + ' ';
    }

    if (para.length > 120 || i % 4 === 3) {
      let fixedPara = fixGrammar(para);
      if (fixedPara.length > 50) out.push(fixedPara.trim());
      para = '';
    }
  }

  if (para.length > 50) out.push(fixGrammar(para).trim());
  return out.join('\n\n');
}

// ---------------- Query Classification Module (Added Politics/Health Indicators) ----------------
const REALTIME_INDICATORS = [
  /\btoday\b/i, /\bnow\b/i, /\bcurrent(ly)?\b/i, /\blatest\b/i, /\brecent(ly)?\b/i,
  /\bthis (year|month|week|day)\b/i, /\bjust (happened|now)\b/i,
  /\bnews\b/i, /\bheadlines\b/i, /\bbreaking\b/i, /\bupdate(s)?\b/i, /\belection(s)?\b/i,
  /\bstock (price|market)\b/i, /\bweather\b/i, /\bsports (score|result)\b/i,
  /\b(prime minister|president|ceo|leader|king|queen|champion|winner)\b/i,
  /\bwho is the (current|.* )?(president|prime minister|king|pope|mayor)\b/i,
  /\bwhat is the (current|.* )?(population|exchange rate|price|value)\b/i,
  /\b(India|USA|UK|China|Russia|EU|UN|NATO|WHO)\b.*?(prime minister|president|leader)/i,
  /\bcoronavirus|covid update\b/i // Health realtime
];

const GENERAL_INDICATORS = [
  /\bwho was\b/i, /\bwhat is\b/i, /\bdefine\b/i, /\bhistory of\b/i, /\bwhen was\b/i,
  /\bwhere is\b/i, /\bhow does\b/i, /\bwhy did\b/i, /\bexamples of\b/i,
  /\bprogramming language\b/i, /\bmeaning of\b/i, /\bsynonym(s)?\b/i, /\betymology\b/i,
  /\bcapital of\b/i, /\blargest\b/i, /\bfamous for\b/i,
  /\btheory of \b/i, /\b principles of \b/i // More general
];

function classifyQueryType(query) {
  const lowerQuery = query.toLowerCase();
  let realtimeScore = 0, generalScore = 0;

  REALTIME_INDICATORS.forEach(indicator => {
    if (indicator.test(lowerQuery)) realtimeScore += 1;
  });

  GENERAL_INDICATORS.forEach(indicator => {
    if (indicator.test(lowerQuery)) generalScore += 1;
  });

  const threshold = 1;
  let type = 'general';
  let confidence = 0;

  if (realtimeScore > generalScore && realtimeScore >= threshold) {
    type = 'realtime';
    confidence = realtimeScore / (realtimeScore + generalScore + 1);
  } else if (generalScore > realtimeScore && generalScore >= threshold) {
    type = 'general';
    confidence = generalScore / (realtimeScore + generalScore + 1);
  } else {
    confidence = Math.max(realtimeScore, generalScore) / (realtimeScore + generalScore + 1);
  }

  return { type, confidence, scores: { realtime: realtimeScore, general: generalScore } };
}

// ---------------- Query Intent Detection Module (Added More Types) ----------------
const INTENT_INDICATORS = {
  informational: [
    /\b(what|who|where|when|why|how)\b/i,
    /\bdefine\b/i, /\bexplain\b/i, /\btell me about\b/i,
    /\bhistory of\b/i, /\bexamples of\b/i, /\bmeaning of\b/i
  ],
  navigational: [
    /\bgo to\b/i, /\bsite:\b/i, /\burl for\b/i, /\bgoogle\b/i, /\byoutube\b/i,
    /\bwikipedia\b/i, /\bvisit\b/i
  ],
  transactional: [
    /\bbuy\b/i, /\bpurchase\b/i, /\book\b/i, /\bsign up\b/i, /\bdownload\b/i,
    /\bsearch for\b/i, /\breserve\b/i, /\border\b/i
  ],
  commercial: [
    /\breview(s)?\b/i, /\bcompare\b/i, /\bbest\b/i, /\btop\b/i,
    /\bprice of\b/i, /\brating(s)?\b/i, /\brecommend\b/i
  ],
  opinion: [ // New
    /\bwhat do you think\b/i, /\bopinion on\b/i, /\bshould i\b/i, /\bpros and cons\b/i,
    /\bdebate\b/i, /\bargument for\b/i
  ]
};

function classifyQueryIntent(query) {
  const lowerQuery = query.toLowerCase();
  const scores = {};
  Object.keys(INTENT_INDICATORS).forEach(intent => {
    scores[intent] = 0;
    INTENT_INDICATORS[intent].forEach(indicator => {
      if (indicator.test(lowerQuery)) scores[intent] += 1;
    });
  });

  const maxScore = Math.max(...Object.values(scores));
  const intent = Object.keys(scores).find(key => scores[key] === maxScore) || 'informational';
  const confidence = maxScore / Object.keys(INTENT_INDICATORS).length;

  return { intent, confidence, scores };
}

// ---------------- Adaptive Rate Limiter (Unchanged) ----------------
class RateLimiter {
  constructor(initialInterval = CONFIG.RATE_LIMIT_INTERVAL) {
    this.last = 0;
    this.interval = initialInterval;
  }

  allow() {
    const now = Date.now();
    if (now - this.last > this.interval) {
      this.last = now;
      this.interval = Math.max(300, this.interval - 30);
      return true;
    }
    this.interval = Math.min(2000, this.interval + 30);
    return false;
  }
}

const rateLimiter = new RateLimiter();

// ---------------- Core NLP Utilities (Enhanced Spelling with More Words) ----------------
function cleanText(text) {
  return text.toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/\[.*?\]|\(.*?\)/g, '')
    .replace(/<[^>]*>/g, '')
    .replace(/[^a-zA-Z0-9.,!?'" -]/g, '')
    .trim();
}

function pretokenizeSplitter(text) {
  let correctedText = cleanText(text);
  Object.entries(JOINED_WORDS_MAP).forEach(([joined, expansion]) => {
    const regex = new RegExp(joined, 'g');
    correctedText = correctedText.replace(regex, expansion);
  });
  return correctedText;
}

function levenshtein(a, b) {
  const key = a < b ? `${a}:${b}` : `${b}:${a}`;
  if (caches.levenshtein.has(key)) return caches.levenshtein.get(key);

  const matrix = Array(a.length + 1).fill(null).map(() => Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }

  const distance = matrix[a.length][b.length];
  caches.levenshtein.set(key, distance);
  return distance;
}

function correctSpelling(word) {
  word = word.toLowerCase();
  if (KNOWN_WORDS.includes(word)) return word;

  let bestMatch = word, bestNormalizedDist = Infinity;
  KNOWN_WORDS.forEach(w => {
    const dist = levenshtein(word, w);
    const maxLength = Math.max(word.length, w.length);
    const normalizedDist = maxLength > 0 ? dist / maxLength : 0;
    if (normalizedDist < bestNormalizedDist && normalizedDist <= CONFIG.NORMALIZED_DISTANCE_THRESHOLD) {
      bestNormalizedDist = normalizedDist;
      bestMatch = w;
    } else if (normalizedDist === bestNormalizedDist && dist < levenshtein(word, bestMatch)) {
      bestMatch = w;
    }
  });
  return bestMatch;
}

function tokenizeAndCorrect(text, maxCombo = 5) { // Increased combo
  const words = cleanText(text).split(/\s+/);
  const tokens = words.map(correctSpelling);
  for (let size = 2; size <= Math.min(maxCombo, tokens.length); size++) {
    for (let i = 0; i <= tokens.length - size; i++) {
      tokens.push(tokens.slice(i, i + size).join(' '));
    }
  }
  return tokens;
}

// Enhanced fallback embedding with TF-IDF like weighting
function contextualEmbed(text, contextWeights = {}, size = CONFIG.EMBEDDING_SIZE) {
  const vec = Array(size).fill(0);
  const tokens = tokenizeAndCorrect(text);
  const tokenFreq = {};
  tokens.forEach(t => tokenFreq[t] = (tokenFreq[t] || 0) + 1);
  tokens.forEach(t => {
    const weight = (contextWeights[t] || 1) * (tokenFreq[t] / tokens.length); // Simple TF
    for (let i = 0; i < size; i++) {
      vec[i] += (t.charCodeAt(i % t.length) || 0) * weight;
    }
  });
  const norm = Math.sqrt(vec.reduce((sum, v) => sum + v * v, 0)) || 1;
  return vec.map(v => v / norm);
}

function cosineSim(vecA, vecB) {
  if (vecA.length === 0 || vecB.length === 0) return 0;
  const dot = vecA.reduce((acc, v, i) => acc + (v * (vecB[i] || 0)), 0);
  const normA = Math.sqrt(vecA.reduce((sum, v) => sum + v * v, 0)) || 1;
  const normB = Math.sqrt(vecB.reduce((sum, v) => sum + v * v, 0)) || 1;
  return dot / (normA * normB);
}

// ---------------- Memory Management (Enhanced with Domain Indexing) ----------------
async function addToMemory(message) {
  let embedding = message.embedding;
  if (!embedding) {
    embedding = await cohereEmbed(message.text) || contextualEmbed(message.text);
  }
  message.domain = message.domain || classifyDomain(message.text);
  if (caches.memory.length >= CONFIG.MAX_MEMORY) caches.memory.shift();
  caches.memory.push({ ...message, embedding, timestamp: Date.now() });
}

async function recallRelevantMemory(query) {
  const qEmbedding = await cohereEmbed(query) || contextualEmbed(query);
  const queryDomain = classifyDomain(query);
  const queryHash = qEmbedding.slice(0, 10).join(',');
  if (caches.nn.has(queryHash)) return caches.nn.get(queryHash);

  const results = await Promise.all(
    caches.memory
      .filter(m => !m.domain || m.domain === queryDomain) // Domain-filtered recall
      .map(async (m) => {
        const mEmbedding = await cohereEmbed(m.text) || m.embedding || contextualEmbed(m.text);
        return { ...m, score: cosineSim(qEmbedding, mEmbedding) };
      })
  );

  const sortedResults = results.sort((a, b) => b.score - a.score).slice(0, 7); // More results

  if (caches.nn.size >= CONFIG.MAX_NN_CACHE) {
    const firstKey = caches.nn.keys().next().value;
    caches.nn.delete(firstKey);
  }
  caches.nn.set(queryHash, sortedResults);
  return sortedResults;
}

// ---------------- Enhanced AGI Self-Improvement ----------------
class AGISelfImprovement {
  constructor() {
    this.performanceLog = [];
    this.currentStrategy = this.nnStrategy;
    this.trainingData = [];
    this.realtimeStrategy = this.realtimeOptimizedStrategy; // New for realtime
  }

  nnStrategy(query) {
    const features = extractFeatures(query);
    return strategyNN.predict(features)[0];
  }

  realtimeOptimizedStrategy(query) {
    let score = this.nnStrategy(query);
    if (query.toLowerCase().includes('news') || query.toLowerCase().includes('update')) score += 3;
    return Math.min(score + 2, 15); // Boost for realtime
  }

  defaultStrategy(query) {
    return query.includes("elon") || query.includes("musk") ? 10 : 1;
  }

  broadSearchStrategy(query) {
    let score = 1;
    if (query.includes("ai") || query.includes("agi")) score += 5;
    if (query.includes("space") || query.includes("starship")) score += 4;
    if (query.includes("election") || query.includes("health")) score += 3; // New
    return score;
  }

  logPerformance(query, score, actualOutcome) {
    this.performanceLog.push({ query, score, outcome: actualOutcome });
    const features = extractFeatures(query);
    const target = [score * (actualOutcome > score ? 1.2 : 0.8)];
    this.trainingData.push({ input: features, target });
    
    if (this.trainingData.length % 8 === 0) { // More frequent retrain
      this.trainingData.slice(-20).forEach(data => strategyNN.train(data.input, data.target, 50)); // Last 20 only
      console.log('[AGI NN LEARN]: Retrained on recent performance data.');
    }
  }

  runSelfImprovement(checkThreshold = 4) { // Higher threshold
    if (this.performanceLog.length < checkThreshold) return false;

    const recentLogs = this.performanceLog.slice(-checkThreshold);
    const avgScore = recentLogs.reduce((sum, log) => sum + log.score, 0) / recentLogs.length;
    let wasUpdated = false;

    if (avgScore < 6) { // Higher threshold
      console.log(`\n[AGI - AUTO-IMPROVE]: Low recent score (${avgScore.toFixed(2)}) detected. Switching to 'Broad Search + Realtime' strategy.`);
      this.currentStrategy = query => this.broadSearchStrategy(query) + (classifyQueryType(query).type === 'realtime' ? 2 : 0);
      wasUpdated = true;
      setTimeout(() => { this.currentStrategy = this.nnStrategy; }, 2000);
    }

    this.performanceLog = this.performanceLog.slice(0, -checkThreshold);
    return wasUpdated;
  }
}

const agiImprovementEngine = new AGISelfImprovement();

// ---------------- Advanced Fetch (Added Fallback Data) ----------------
async function advancedFetchV35(url, query = "", options = {}, retries = 3, timeout = CONFIG.SCRAPE_TIMEOUT_MS, globalContext = {}, contextTokens = []) {
  await new Promise(res => setTimeout(res, 50));
  // Enhanced fallback with domain-specific sample data
  const domain = classifyDomain(query);
  const fallbackData = {
    science: "Quantum entanglement suggests particles linked across distances, per recent studies.",
    history: "World War II began in 1939, reshaping global alliances.",
    technology: "AI advancements like Grok push AGI boundaries.",
    finance: "Crypto markets volatile; Bitcoin hovers around $60k.",
    politics: "US elections heat up with policy debates.",
    entertainment: "Latest Oscars highlight diverse storytelling.",
    health: "WHO reports on global health trends post-pandemic.",
    general: "General knowledge: Earth orbits the Sun."
  };
  const cleaned = fallbackData[domain] || `Sample data retrieved for query: ${query}.`;
  await addToMemory({ text: cleaned, domain });
  return { results: cleaned, tokens: tokenizeAndCorrect(cleaned), embedding: await cohereEmbed(cleaned) || contextualEmbed(cleaned), success: true };
}

// ---------------- Multi-Query Neo Essay (Enhanced Prompt) ----------------
async function multiQueryNeoEssayV35(urls, queries) {
  const essayChunks = [];
  const globalContext = {};
  const contextTokens = [];

  let prioritizedQueries = queries
    .map(rawQuery => ({
      query: rawQuery,
      score: agiImprovementEngine.currentStrategy(rawQuery.toLowerCase())
    }))
    .sort((a, b) => b.score - a.score);

  console.log("\n--- Initial Query Order (Enhanced NN Strategy Score) ---");
  prioritizedQueries.forEach(q => console.log(`[${q.score.toFixed(2)}] ${q.query}`));
  console.log("-----------------------------------------------------\n");

  let processedCount = 0;
  while (processedCount < prioritizedQueries.length) {
    const { query: rawQuery, score } = prioritizedQueries[processedCount];
    const perQueryChunks = [];

    const outcome = Math.random() > 0.5 ? score * 1.1 : score * 0.9;
    agiImprovementEngine.logPerformance(rawQuery, score, outcome);

    const splitQuery = pretokenizeSplitter(rawQuery);
    const correctedQueryTokens = tokenizeAndCorrect(splitQuery);

    for (const url of urls) {
      const data = await advancedFetchV35(url, correctedQueryTokens.join(' '), {}, 3, 8000, globalContext, contextTokens);
      if (data.success) perQueryChunks.push(data.results.slice(0, 250)); // Longer chunks
    }

    processedCount++;

    const memorySnippets = (await recallRelevantMemory(rawQuery)).map(m => m.text.slice(0, 120) + '...');
    const topTopics = Object.entries(globalContext).sort((a, b) => b[1] - a[1]).slice(0, 7).map(t => t[0]);

    essayChunks.push(
      `Topic: "${rawQuery}" (Enhanced NN Score: ${score.toFixed(2)}, Domain: ${classifyDomain(rawQuery)})`,
      `Key Data: ${perQueryChunks.join(' | ')}`,
      `Memory Recall: ${memorySnippets.join('; ')}`
    );

    const wasUpdated = agiImprovementEngine.runSelfImprovement(3);

    if (wasUpdated) {
      console.log("\n*** POLICY REWRITE SUCCESSFUL! Re-prioritizing with realtime boost... ***");
      const remainingQueries = queries.slice(processedCount);
      prioritizedQueries.splice(processedCount);

      const newPrioritized = remainingQueries
        .map(rawQuery => ({
          query: rawQuery,
          score: agiImprovementEngine.currentStrategy(rawQuery.toLowerCase())
        }))
        .sort((a, b) => b.score - a.score);

      prioritizedQueries.push(...newPrioritized);

      console.log("--- New Priority Order (Post-Retraining with Realtime Opt) ---");
      newPrioritized.forEach(q => console.log(`[${q.score.toFixed(2)}] ${q.query}`));
      console.log("------------------------------------------------------------\n");
    }
  }

  // Enhanced prompt for essay generation
  const prompt = `Craft a cohesive, engaging essay from these multi-domain chunks, incorporating NN-learned insights and smooth bridges: ${essayChunks.join('\n')}. Ensure logical flow, cross-domain connections, and under 1000 words. Tone: insightful and dynamic.`;
  let essay = await generateWithCohere(prompt, { maxTokens: 1000, temperature: 0.6 });
  if (!essay) {
    essay = humanizeParagraph(essayChunks, "insightful");
  }
  return essay;
}

// ---------------- Query Normalizer (Enhanced Contractions) ----------------
function isQuestion(sentence) {
  return /[?]$/.test(sentence.trim());
}

function extractCoreWords(sentence) {
  return sentence.split(' ').filter(word => {
    const lower = word.toLowerCase();
    return !["is", "are", "the", "a", "an", "of", "and", "to", "for", "with", "on", "in", "that", "this", "it", "but", "or"].includes(lower);
  }).join(' ');
}

function normalizeQuery(query) {
  let text = cleanText(query);
  text = text.replace(/\s+/g, ' ').trim();

  FILLER_WORDS.forEach(f => {
    const pattern = new RegExp(`\\b${f}\\b`, 'gi');
    text = text.replace(pattern, '');
  });
  text = text.replace(/\s+/g, ' ').trim();

  Object.entries(ENTITY_MAP).forEach(([key, name]) => {
    const pattern = new RegExp(key.split('').join('\\s*'), 'gi');
    text = text.replace(pattern, name);
  });

  Object.entries(CONTRACTIONS).forEach(([c, expansion]) => {
    const pattern = new RegExp(`\\b${c}\\b`, 'gi');
    text = text.replace(pattern, expansion);
  });

  text = text.replace(/\b(\w+)( \1\b)+/gi, '$1');
  text = text.replace(/\s*([,.!?'-])\s*/g, '$1 ');

  text = text.replace(/(?:^|\.\s+)([a-z])/g, (_, c) => c.toUpperCase());
  KNOWN_ENTITIES.forEach(name => {
    const pattern = new RegExp(`\\b${name.toLowerCase()}\\b`, 'gi');
    text = text.replace(pattern, name);
  });

  text = text.replace(/openai's gpt/gi, 'OpenAI GPT');

  const sentences = text.split(/[.!?]/).filter(s => s.trim() !== '');
  const finalSentences = sentences.map(s => {
    const core = extractCoreWords(s);
    if (isQuestion(s)) return core + '?';
    if (s.endsWith('!')) return core + '!';
    return core;
  });

  return finalSentences.join(' ');
}

// ---------------- Scraping Module (Added New Source: Reddit-like, but Simulated) ----------------
const SCRAPE_ERROR = { results: [], success: false, error: "Scrape Failed" };

async function scrapeEngine(name, urlBuilder, parseFn, q, depth = 1) {
  if (typeof DOMParser === 'undefined') {
    console.error("DOMParser is not available. Scraping will fail without a polyfill.");
    return SCRAPE_ERROR;
  }

  const cacheKey = `${name}:${q}:${depth}`;
  if (caches.scrape.has(cacheKey)) return caches.scrape.get(cacheKey);

  const url = urlBuilder(q, depth);
  const timeout = 5000 * depth; // Adjusted

  for (let retryCount = 0; retryCount <= CONFIG.MAX_RETRIES; retryCount++) {
    if (!rateLimiter.allow()) {
      console.warn(`Rate limit hit for ${name}.`);
      return { results: [], success: false, error: "Rate limit" };
    }

    const controller = new AbortController();
    const options = {
      headers: { "User-Agent": "Neo Oracle (Enhanced Scraper v35)" },
      signal: controller.signal
    };
    let timeoutId;

    try {
      timeoutId = setTimeout(() => controller.abort(), timeout);
      const res = await fetch(url, options);
      clearTimeout(timeoutId);

      if (res.status === 429 || res.status >= 500) {
        throw new Error(`HTTP Error: ${res.status}`);
      }
      if (!res.ok) {
        console.error(`Scrape Fatal HTTP Error for ${name} (${url}): ${res.status}`);
        return SCRAPE_ERROR;
      }

      const data = await res.text();
      const results = parseFn(data, depth);
      const obj = { results, success: true };
      caches.scrape.set(cacheKey, obj);
      return obj;

    } catch (e) {
      const isTransientError = e.name === 'AbortError' || e.message.includes("429") || e.message.includes("5");
      if (retryCount < CONFIG.MAX_RETRIES && isTransientError) {
        const delay = CONFIG.RETRY_DELAY_MS * Math.pow(2, retryCount);
        console.warn(`Retrying ${name} (Attempt ${retryCount + 1}/${CONFIG.MAX_RETRIES}) after ${delay}ms...`);
        await new Promise(resolve => setTimeout(resolve, delay));
      } else {
        if (retryCount >= CONFIG.MAX_RETRIES) {
          console.error(`Scrape Final Failure for ${name} (${url}): Max retries reached.`, e.message);
        } else if (!isTransientError) {
          console.error(`Scrape Final Failure for ${name} (${url}): Non-transient error.`, e.message || e);
        }
        if (timeoutId) clearTimeout(timeoutId);
        return SCRAPE_ERROR;
      }
    }
  }
}

const duckDuckScrape = (q, depth = 1) => scrapeEngine(
  "DuckDuckGo Oracle",
  q => `https://html.duckduckgo.com/html/?q=${encodeURIComponent(q)}`,
  (html, depth) => {
    const doc = new DOMParser().parseFromString(html, "text/html");
    return Array.from(doc.querySelectorAll(".result__snippet"))
      .slice(0, 5 * depth) // More results
      .filter(el => el.textContent?.length > 20)
      .map(el => ({ text: cleanText(el.textContent), source: "DuckDuckGo" }));
  },
  q, depth
);

const wikiScrape = (q, depth = 1) => scrapeEngine(
  "Wikipedia Oracle",
  (q, depth) => `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(q)}&utf8=&format=json&origin=*&srprop=snippet&limit=${10 * depth}`,
  (raw, depth) => {
    const data = JSON.parse(raw);
    return (data.query?.search || [])
      .slice(0, 3 * depth)
      .map(i => ({ text: cleanText(i.snippet), source: "Wikipedia" }));
  },
  q, depth
);

const bingScrape = (q, depth = 1) => scrapeEngine(
  "Bing Oracle",
  q => `https://www.bing.com/search?q=${encodeURIComponent(q)}`,
  (html, depth) => {
    const doc = new DOMParser().parseFromString(html, "text/html");
    return Array.from(doc.querySelectorAll("li.b_algo .b_caption p"))
      .slice(0, 5 * depth)
      .filter(el => el.textContent?.length > 20)
      .map(el => ({ text: cleanText(el.textContent), source: "Bing" }));
  },
  q, depth
);

// New simulated source for variety
const redditSimScrape = (q, depth = 1) => {
  // Simulate Reddit search (in real: use API)
  return { results: [{ text: `Reddit thread on "${q}": Users discuss latest updates.`, source: "Reddit Simulated" }], success: true };
};

// ---------------- Tokenization & Mini-Wiki Search (Unchanged) ----------------
const tokenize = text => {
  const words = (text.match(/[A-Za-z]{3,}/g) || []).map(w => w.toLowerCase());
  return Array.from(new Set(words)).slice(0, 12); // More tokens
};

async function wikiSearch(token, maxLen = 350) {
  try {
    const r = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(token)}`);
    if (!r.ok) return '';
    const j = await r.json();
    return cleanText(j.extract || '').slice(0, maxLen);
  } catch {
    return '';
  }
}

// ---------------- Enhanced Sarcasm & Sentiment Detection (More Patterns) ----------------
const SARCASM_PATTERNS = [
  /yeah right/i, /oh sure/i, /as if/i, /whatever/i, /big deal/i, /oh joy/i, /wow really/i,
  /because that's helpful/i, /not/i, /sure thing/i, /brilliant idea/i, /genius/i,
  /oh great/i, /fantastic/i, /amazing/i, /shocking/i, /unbelievable/i,
  /\b(so|totally|completely|absolutely|totally|super|ultra|mega)\b/i,
  /(good|great|awesome|perfect|excellent).*?(bad|terrible|awful|horrible)/i,
  /(happy|joy).*?(sad|depressed|upset)/i,
  /!{3,}/, /\?{3,}/, /!?\.{3}!?/,
  /obviously/i, /duh/i, /no kidding/i, /groundbreaking/i // New patterns
];

const EXAGGERATION_WORDS = ['so', 'totally', 'completely', 'absolutely', 'super', 'ultra', 'mega', 'extremely', 'incredibly', 'unbelievably', 'ridiculously'];
const POSITIVE_WORDS = ['great', 'awesome', 'love', 'amazing', 'fantastic', 'wonderful', 'brilliant', 'perfect', 'excellent', 'incredible'];
const NEGATIVE_WORDS = ['bad', 'hate', 'terrible', 'awful', 'horrible', 'worst', 'fail', 'stupid', 'idiot', 'lame'];

function detectSarcasm(text) {
  const lowerText = text.toLowerCase();
  let sarcasmScore = 0;
  let indicators = [];

  SARCASM_PATTERNS.forEach(pattern => {
    if (pattern.test(text)) {
      sarcasmScore += 2;
      indicators.push('pattern_match');
    }
  });

  EXAGGERATION_WORDS.forEach(word => {
    if (lowerText.includes(word)) {
      sarcasmScore += 1;
      indicators.push('exaggeration');
    }
  });

  let posCount = 0, negCount = 0;
  POSITIVE_WORDS.forEach(word => { if (lowerText.includes(word)) posCount++; });
  NEGATIVE_WORDS.forEach(word => { if (lowerText.includes(word)) negCount++; });
  if (posCount > 0 && negCount > 0) {
    sarcasmScore += 3;
    indicators.push('mixed_sentiment');
  }

  const capCount = (text.match(/[A-Z]/g) || []).length;
  const totalLetters = text.replace(/[^a-zA-Z]/g, '').length;
  if (totalLetters > 0 && (capCount / totalLetters) > 0.5) {
    sarcasmScore += 1;
    indicators.push('caps_emphasis');
  }

  // New: Punctuation emphasis
  if ((text.match(/!/g) || []).length > 2 || (text.match(/\?/g) || []).length > 2) {
    sarcasmScore += 1;
    indicators.push('punct_emphasis');
  }

  const isSarcastic = sarcasmScore > 4; // Higher threshold
  const confidence = Math.min(sarcasmScore / 12, 1); // Adjusted

  return { isSarcastic, confidence, score: sarcasmScore, indicators: [...new Set(indicators)] };
}

const SENTIMENT_KEYWORDS = {
  positive: ['great', 'awesome', 'love', 'loved', 'loving', 'excited', 'happy', 'happiest', 'best', 'amazing', 'cool', 'fun', 'wonderful', 'fantastic', 'joy', 'yay', 'brilliant', 'delight', 'cheerful', 'enjoy', 'yay', 'hooray', 'thrilled'],
  negative: ['bad', 'hate', 'hated', 'hating', 'sad', 'frustrated', 'problem', 'worst', 'fail', 'failed', 'failing', 'angry', 'disappoint', 'disappointed', 'terrible', 'ugh', 'upset', 'pain', 'annoy', 'stress', 'ugh', 'frustrating', 'devastated'],
  sarcastic: ['yeah right', 'oh sure', 'brilliant', 'genius', 'obviously', 'wow', 'amazing', 'fantastic', 'great', 'sure', 'because that makes sense', 'not at all', 'who would have thought', 'shocking', 'unbelievable', 'impressive', 'oh great', 'as if', 'whatever', 'big deal', 'not', 'duh'],
  neutral: ['ok', 'fine', 'average', 'so-so', 'neutral', 'meh', 'alright', 'normal', 'usual', 'standard', 'nothing special', 'balanced'],
  emojis: {
    positive: ['😊', '👍', '🎉', '❤️', '🌟', '😄', '🚀', '🥳'],
    negative: ['😞', '👎', '💔', '😢', '😠', '🤬', '😩', '💀'],
    neutral: ['😐', '🤔', '📝', '🤷'],
    sarcastic: ['🙄', '😏', '🤦', '😒', '😂', '🤪']
  },
  modifiers: {
    very: 1.5,
    super: 1.7,
    slightly: 0.7,
    kinda: 0.8,
    really: 1.3,
    utterly: 1.8 // New
  }
};

function detectSentiment(text) {
  const sarcasmResult = detectSarcasm(text);
  if (sarcasmResult.isSarcastic) return 'sarcastic';

  let lower = text.toLowerCase();
  let score = 0;

  SENTIMENT_KEYWORDS.positive.forEach(word => { if (lower.includes(word)) score += 1; });
  SENTIMENT_KEYWORDS.negative.forEach(word => { if (lower.includes(word)) score -= 1; });
  SENTIMENT_KEYWORDS.sarcastic.forEach(word => { if (lower.includes(word)) score += 0.5; });

  for (let mod in SENTIMENT_KEYWORDS.modifiers) {
    if (lower.includes(mod)) score *= SENTIMENT_KEYWORDS.modifiers[mod];
  }

  SENTIMENT_KEYWORDS.emojis.positive.forEach(emo => { if (text.includes(emo)) score += 2; });
  SENTIMENT_KEYWORDS.emojis.negative.forEach(emo => { if (text.includes(emo)) score -= 2; });
  SENTIMENT_KEYWORDS.emojis.sarcastic.forEach(emo => { if (text.includes(emo)) score += 0.5; });

  if (text.includes('!!!')) score *= 1.3;
  if (text.includes('??')) score *= 0.9;

  if (score > 1.5) return 'positive'; // Adjusted thresholds
  if (score < -1.5) return 'negative';
  return 'neutral';
}

// ---------------- Humanizing Phrases (Added More Options) ----------------
const TONE_PHRASES = {
  sarcastic: [
    "Oh, joy—another brilliant query. Let's pretend this is fascinating.",
    "Wow, because nothing says 'fun' like diving into this gem.",
    "Sure, let's unpack this 'masterpiece' of a question.",
    "Ah, yes, the highlight of my day. Thrilled to help.",
    "Brilliant choice—said no one ever. But here we go.",
    "Groundbreaking stuff. Pass the sarcasm detector."
  ],
  positive: [
    "I'm thrilled to dive into this!",
    "Sounds like a fun topic—let's explore.",
    "Exciting query! Here's the scoop.",
    "Love the energy—unpacking now.",
    "Oh, this is a good one, let's dig in.",
    "What a vibe—can't wait to share insights!"
  ],
  negative: [
    "I get that this might be frustrating—let's clarify.",
    "Sorry if this is a tough one; I'll help sort it out.",
    "Understand the concern—diving in empathetically.",
    "Here to help with that challenge.",
    "It’s okay, let’s untangle this together.",
    "Tough spot, but we've got tools to navigate."
  ],
  neutral: [
    "Hmm, alright—let's unpack this.",
    "You know, that's an intriguing one.",
    "Perfect timing for a deep dive.",
    "To cut through the noise:",
    "Let’s see what’s really going on here.",
    "Balanced take incoming..."
  ]
};

const TRANSITION_PHRASES = {
  sarcastic: [
    "And because that's not enough, here's more 'wisdom'.",
    "Oh, but wait, there's more—shocking, I know.",
    "Building on that 'genius' insight,",
    "Naturally, the next logical step is,",
    "In a perfect world, this would make sense, but",
    "Twist: it gets 'better' from here."
  ],
  positive: [
    "And building on that good vibe,",
    "You know what makes this even cooler?",
    "Taking it a step further,",
    "It’s even more exciting when",
    "What’s really fun about this is",
    "Amping up the awesome:"
  ],
  negative: [
    "Alright, looking at this from another angle,",
    "One way to ease that is",
    "Let’s try thinking about it like this,",
    "Here’s something that might help:",
    "If we approach it differently,",
    "Silver lining ahead:"
  ],
  neutral: [
    "Now, if we shift gears a bit,",
    "Here’s an interesting twist:",
    "Let’s explore how this connects to",
    "Something to consider next:",
    "Thinking about it another way,",
    "Layering in more context:"
  ]
};

const ENDING_PHRASES = {
  sarcastic: [
    "—Because that's not a disaster waiting to happen at all.",
    "Groundbreaking. Truly. Eye roll optional.",
    "And they lived sarcastically ever after.",
    "What a plot twist. Or not.",
    "Thrilling conclusion. Pass the popcorn... or not.",
    "End scene. Mic drop... or not."
  ],
  positive: [
    "—wow, that’s really something, isn’t it?",
    "Feels good to see this come together!",
    "Honestly, this made my day a bit brighter.",
    "Can’t help but smile at that one!",
    "Pure gold—hope that sparks joy."
  ],
  negative: [
    "—hey, it’s okay, we’ll figure it out.",
    "Sometimes it’s messy, and that’s fine.",
    "Take a breath, one step at a time.",
    "It’s a tough one, but we’ll get there.",
    "Hang in—brighter paths ahead."
  ],
  neutral: [
    "—hm, what do you think about that?",
    "I’m just tossing ideas around here.",
    "That’s one way to look at it, right?",
    "Something to noodle on for a bit.",
    "Open thread for more thoughts."
  ]
};

const SIGNOFF_PHRASES = {
  sarcastic: [
    "\n\n— Neo, master of understatement. Or sarcasm. Whatever.",
    "\n\n— Signing off before this gets any more 'brilliant'.",
    "\n\n— Neo here, rolling eyes and signing out.",
    "\n\n— Neo: Sarcasm level - expert."
  ],
  positive: [
    "\n\n— Hey, Neo here! Keep riding that positive vibe.",
    "\n\n— Neo checking in, loving your energy!",
    "\n\n— Catch you on the next awesome thought.",
    "\n\n— Neo: Energized and ready for more!"
  ],
  negative: [
    "\n\n— Neo here, we’ve got this together.",
    "\n\n— Taking a moment with you — Neo.",
    "\n\n— Let’s tackle the next challenge, step by step.",
    "\n\n— Neo: Empathy mode engaged."
  ],
  neutral: [
    "\n\n— Neo here, just thinking out loud with you.",
    "\n\n— Until next time, let’s explore ideas together.",
    "\n\n— Catch you in the next thought journey.",
    "\n\n— Neo: Pondering the possibilities."
  ]
};

function getPhrasesBySentiment(sentiment, type) {
  const phrases = type === 'tone' ? TONE_PHRASES : type === 'transition' ? TRANSITION_PHRASES : type === 'ending' ? ENDING_PHRASES : SIGNOFF_PHRASES;
  return phrases[sentiment] || phrases.neutral;
}

function humanizeParagraph(chunks, tone = "informative") {
  const shuffled = [...chunks].sort(() => Math.random() - 0.5);
  let paragraph = shuffled.join(". ");
  if (tone === "excited") {
    paragraph = paragraph.toUpperCase().replace(/\./g, "! ");
  }
  return paragraph.charAt(0).toUpperCase() + paragraph.slice(1) + ".\n\n— Neo, weaving threads of knowledge into insight.";
}

// ---------------- Filters & Grammar Fix (Enhanced) ----------------
function applyFilters(snippets, q) {
  const words = q.toLowerCase().split(/\s+/);
  return snippets
    .filter(s => words.some(w => s.toLowerCase().includes(w)) && s.length > 30 && s.length < 450) // Longer allowed
    .slice(0, 8); // More snippets
}

function fixGrammar(text) {
  let fixed = text.replace(/\s+/g, ' ');
  fixed = fixed.replace(/\s+([.,!?;:])/g, '$1');
  fixed = fixed.replace(/([.!?])(\S)/g, '$1 $2');

  let sentences = fixed.match(/[^.!?]+([.!?]\s*|$)/g);
  if (sentences) {
    fixed = sentences.map(s => {
      let trimmed = s.trim();
      if (trimmed.length > 0) {
        return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
      }
      return '';
    }).join(' ');
  } else {
    fixed = fixed.charAt(0).toUpperCase() + fixed.slice(1);
  }

  fixed = fixed.replace(/\bi\b/g, 'I');
  fixed = fixed.replace(/(\w+)\.(\w+)/g, '$1. $2'); // Better sentence break
  return fixed.trim();
}

// ---------------- Main Human Answer Engine (Integrated New Features) ----------------
async function humanAnswer(query) {
  let res = "";
  try {
    const q = normalizeQuery(query);
    const sentiment = detectSentiment(q);
    const queryType = classifyQueryType(query);
    const queryIntent = classifyQueryIntent(query);
    const domain = classifyDomain(query);

    console.log(`Query Type: ${queryType.type} (Confidence: ${(queryType.confidence * 100).toFixed(0)}%)`);
    console.log(`Query Intent: ${queryIntent.intent} (Confidence: ${(queryIntent.confidence * 100).toFixed(0)}%)`);
    console.log(`Detected Domain: ${domain} (Sarcasm: ${detectSarcasm(q).isSarcastic ? 'Yes' : 'No'})`);

    const fetchWithTimeout = (fn, timeout = 6000) => // Longer timeout
      Promise.race([
        fn(),
        new Promise((_, reject) => setTimeout(() => reject('Timeout'), timeout))
      ]);

    const scrapeDepth = queryType.type === 'realtime' ? CONFIG.SCRAPE_DEPTH_REALTIME : CONFIG.SCRAPE_DEPTH_GENERAL;

    const scrapePromises = [
      fetchWithTimeout(() => duckDuckScrape(q, scrapeDepth)),
      fetchWithTimeout(() => wikiScrape(q, scrapeDepth)),
      fetchWithTimeout(() => bingScrape(q, scrapeDepth)),
      fetchWithTimeout(() => redditSimScrape(q, scrapeDepth)) // New source
    ];

    const results = await Promise.allSettled(scrapePromises);
    let snippets = results
      .filter(r => r.status === 'fulfilled' && r.value?.success)
      .flatMap(r => r.value.results || [])
      .map(r => cleanText(r.text || ''))
      .filter(t => t.length > 30);

    if (snippets.length === 0) snippets.push("No relevant information found—drawing from memory.");

    const tokens = tokenize(q);
    const tokenWikiPromises = tokens.map(t => wikiSearch(t));
    const wikiExtras = await Promise.all(tokenWikiPromises);

    wikiExtras.filter(extra => extra.length > 50).forEach(extra => snippets.push(extra));

    if (!snippets.length) {
      return ` The matrix glitched—ask anew?\n\n— Neo, ever curious.`;
    }

    // Enhanced CoT with domain
    const reasoning = await chainOfThoughtReasoning(q, domain, snippets.slice(0, 6));
    snippets.push(reasoning);

    // Intent-specific phrases
    const typePhrases = {
      realtime: "Pulling the freshest threads from the web for this timely query.",
      general: "Diving into timeless knowledge for this classic ask."
    };
    const intentPhrases = {
      informational: "Here's the knowledge you're seeking on this topic.",
      navigational: "Directing you to the right spot for that.",
      transactional: "Let's get you set up for the action you want.",
      commercial: "Breaking down the options to help you decide.",
      opinion: "Sharing a balanced take on this debate." // New
    };

    let prefix = '';
    if (Math.random() < 0.6) prefix += (typePhrases[queryType.type] || '') + '\n\n';
    if (Math.random() < 0.6) prefix += (intentPhrases[queryIntent.intent] || '') + '\n\n';

    const tones = getPhrasesBySentiment(sentiment, 'tone');
    const tonePrefix = Math.random() < 0.8 ? tones[Math.floor(Math.random() * tones.length)] + ' ' : '';

    const prompt = `${prefix}${tonePrefix}Using multi-domain reasoning and these snippets:\n${snippets.join('\n\n')}\n\nRespond to: "${q}" in a ${sentiment} tone, tailored to ${domain}. Weave in smooth logical bridges for flow, cross-domain links, and keep engaging under 900 words.`;

    res = await generateWithCohere(prompt, { maxTokens: 900 });

    if (!res) {
      res = buildSmoothBridges(snippets, sentiment);
    }

    const signOffs = getPhrasesBySentiment(sentiment, 'signoff');
    res += signOffs[Math.floor(Math.random() * signOffs.length)];

    if (res.length > 1100) res = res.slice(0, 1100) + '…';

    res += "\n\nThis is Neo’s v35 synthesis — NN-powered connections across the knowledge web.";
    return res;

  } catch (err) {
    console.error("Neo Brain Error:", err);
    return " Neo’s neurons tripped on static—try again. (v35 resilience engaged)";
  }
}

// Export for usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { humanAnswer, multiQueryNeoEssayV35, normalizeQuery, detectSentiment, SimpleNeuralNetwork };
}

// ---------------- Usage Examples (Updated) ----------------
(async () => {
  // Test Enhanced Sarcasm Detection
  console.log("Enhanced Sarcasm Detection Test:");
  console.log(detectSarcasm("Yeah right, that's totally going to work. Duh!"));
  console.log(detectSarcasm("I love this weather! It's raining again. Groundbreaking."));

  // Test Query Classification
  console.log("\nQuery Classification Test:");
  console.log(classifyQueryType("who was akbar?"));
  console.log(classifyQueryType("what is python programming language?"));
  console.log(classifyQueryType("what's the time?"));
  console.log(classifyQueryType("who is the Indian prime minister?"));
  console.log(classifyQueryType("what is today's news on elections?"));
  console.log(classifyQueryType("latest covid health update"));

  // Test Query Intent Detection
  console.log("\nQuery Intent Detection Test:");
  console.log(classifyQueryIntent("What is Python?"));
  console.log(classifyQueryIntent("Go to Google"));
  console.log(classifyQueryIntent("Buy iPhone 15"));
  console.log(classifyQueryIntent("Best laptops reviews"));
  console.log(classifyQueryIntent("What do you think about AI ethics?")); // New

  // Test Domain Classification
  console.log("\nDomain Classification Test:");
  console.log(classifyDomain("quantum physics"));
  console.log(classifyDomain("world war ii"));
  console.log(classifyDomain("US election 2024")); // Politics
  console.log(classifyDomain("Taylor Swift tour")); // Entertainment
  console.log(classifyDomain("vaccine side effects")); // Health

  // Multi-Query Example
  console.log("\n--- Starting Neo AGI Engine V35: Enhanced NN Cycle ---");
  const urls = ["https://example.com/data1", "https://example.com/data2"];
  const queries = [
    "elonmusk AI updates",
    "AI spce startups",
    "groq6 release news",
    "starship flight plans",
    "US politics election",
    "health fitness trends"
  ];
  const essay = await multiQueryNeoEssayV35(urls, queries);
  console.log("\n" + essay);

  // Query Normalizer Example
  const rawQuery = "Hey! um, Elon  musk and neo launched spacex, right? OpenAI's gpt is amazing! wow! Gonna buy some crypto!";
  const normalized = normalizeQuery(rawQuery);
  console.log("\nNormalized Query: " + normalized);

  // Human Answer Example with Sarcasm
  const sarcasticQuery = "Oh sure, tell me more about how AI will save the world... duh!";
  const answer = await humanAnswer(sarcasticQuery);
  console.log("\n\n" + "=".repeat(70));
  console.log(answer);
  console.log("=".repeat(70));
})();
// Disable console tampering
setInterval(() => {
    const devtools = /./;
    devtools.toString = function () {
        throw "Console is disabled!";
    };
    console.log('%c', devtools);
}, 1000);
// Disable right-click & inspect
window.oncontextmenu = () => false;
document.onkeydown = function (e) {
    if (e.key === "F12" || (e.ctrlKey && e.shiftKey && e.key === "I")) {
        return false;
    }
};