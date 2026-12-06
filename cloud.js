import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore, doc, collection, getDoc, setDoc, addDoc, updateDoc, deleteDoc, onSnapshot, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {
  getAuth, signInAnonymously, onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  initializeAppCheck, ReCaptchaEnterpriseProvider
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-check.js";

const firebaseConfig = {
  apiKey: "AIzaSyBefJpWw4qqQkHh3szsjuRs1x4gEpsDGNE",
  authDomain: "neet-web-tracking.firebaseapp.com",
  projectId: "neet-web-tracking",
  storageBucket: "neet-web-tracking.firebasestorage.app",
  messagingSenderId: "204149416605",
  appId: "1:204149416605:web:ef34481eacb23512bbaa74"
};

const RECAPTCHA_ENTERPRISE_SITE_KEY = "6LdCT8ktAAAAAB-cF1Z8d1qi1S6lpyOVYwTeRP80";

const app = initializeApp(firebaseConfig);

initializeAppCheck(app, {
  provider: new ReCaptchaEnterpriseProvider(RECAPTCHA_ENTERPRISE_SITE_KEY),
  isTokenAutoRefreshEnabled: true
});

const db = getFirestore(app);
const auth = getAuth(app);

const COLLECTION = "trackers";
const LS_CODE_KEY = "neet_cloud_tracker_code";
const LS_ROLE_KEY = "neet_cloud_tracker_role";

let currentUid = null;
let activeCode = localStorage.getItem(LS_CODE_KEY) || null;
let activeRole = localStorage.getItem(LS_ROLE_KEY) || null;
let unsubscribeLive = null;
let cloudPushTimer = null;
let lastViewerPayload = null;

/* 💬 SECURE LIVE MESSAGING & INDEPENDENT CHAT FEATURES */
let messagesUnsubscribe = null;
let messagesList = [];
let isMessagesModalOpen = false;

async function waitForAuth(){
  if (currentUid && auth.currentUser) return currentUid;
  return new Promise((resolve) => {
    if (auth.currentUser) {
      currentUid = auth.currentUser.uid;
      resolve(currentUid);
      return;
    }
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user){ 
        currentUid = user.uid; 
        unsub(); 
        resolve(currentUid); 
      }
    });
    signInAnonymously(auth).catch((err) => {
      console.error('Cloud auth failed:', err);
    });
  });
}

window.openMessagesModal = async function() {
  await waitForAuth();
  isMessagesModalOpen = true;
  document.getElementById('custom-messages-modal').classList.add('active');
  document.documentElement.classList.add('no-scroll');
  document.body.classList.add('no-scroll');
  document.getElementById('msg-red-dot').style.display = 'none';
  
  const nameInput = document.getElementById('chat-sender-name-input');
  if (nameInput) {
    let savedChatName = localStorage.getItem('neet_chat_sender_name');
    if (!savedChatName) {
      savedChatName = 'Aspirant';
      localStorage.setItem('neet_chat_sender_name', savedChatName);
    }
    nameInput.value = savedChatName;
    nameInput.disabled = false;
  }

  const chatInput = document.getElementById('chat-input-text');
  if (chatInput) chatInput.disabled = false;

  const sendBtn = document.getElementById('chat-send-btn');
  if (sendBtn) sendBtn.disabled = false;

  renderChatMessages();
  scrollToBottomChat();
  setupMessagesListener();
};

window.closeMessagesModal = function() {
  isMessagesModalOpen = false;
  document.getElementById('custom-messages-modal').classList.remove('active');
  document.documentElement.classList.remove('no-scroll');
  document.body.classList.remove('no-scroll');
};

window.saveChatSenderName = function() {
  const input = document.getElementById('chat-sender-name-input');
  if (!input) return;
  const name = input.value.trim();
  if (!name) {
    showCustomMessage('Please enter a valid display name.', 'error');
    return;
  }
  localStorage.setItem('neet_chat_sender_name', name);
  showCustomMessage('Chat screen name saved! ✨', 'success');
  renderChatMessages();
};

window.toggleEmojiPopup = function(event) {
  event.stopPropagation();
  const box = document.getElementById('emoji-popup-box');
  if (!box) return;
  box.style.display = box.style.display === 'grid' ? 'none' : 'grid';
};

window.selectEmoji = function(emoji) {
  appendEmoji(emoji);
  const box = document.getElementById('emoji-popup-box');
  if (box) box.style.display = 'none';
};

document.addEventListener('click', (e) => {
  const box = document.getElementById('emoji-popup-box');
  if (box && box.style.display === 'grid') {
    if (!e.target.closest('#emoji-popup-box') && !e.target.getAttribute('onclick')?.includes('toggleEmojiPopup')) {
      box.style.display = 'none';
    }
  }
});

window.appendEmoji = function(emoji) {
  const input = document.getElementById('chat-input-text');
  if (input) {
    input.value += emoji;
    input.focus();
  }
};

function setupMessagesListener() {
  if (messagesUnsubscribe) messagesUnsubscribe();
  const chatCode = activeCode || 'NEET-PUBLIC-ROOM';
  const msgsRef = collection(db, COLLECTION, chatCode, 'messages');
  messagesUnsubscribe = onSnapshot(msgsRef, (snapshot) => {
    let loaded = [];
    snapshot.forEach(docSnap => {
      loaded.push({ id: docSnap.id, ...docSnap.data() });
    });
    loaded.sort((a, b) => {
      const ta = a.createdAt?.toMillis ? a.createdAt.toMillis() : (a.createdAt || 0);
      const tb = b.createdAt?.toMillis ? b.createdAt.toMillis() : (b.createdAt || 0);
      return ta - tb;
    });

    if (messagesList.length > 0 && loaded.length > messagesList.length) {
      const latest = loaded[loaded.length - 1];
      if (latest.senderUid !== currentUid && !isMessagesModalOpen) {
        document.getElementById('msg-red-dot').style.display = 'block';
        showCustomMessage('New live message received! 💬', 'info');
      }
    }
    messagesList = loaded;
    if (isMessagesModalOpen) {
      renderChatMessages();
      scrollToBottomChat();
    }
  }, (err) => {
    console.warn('Chat listener error:', err);
  });
}

window.sendChatMessage = async function() {
  const uid = await waitForAuth();
  const input = document.getElementById('chat-input-text');
  const text = input.value.trim();
  if (!text) return;
  
  const urlRegex = /(https?:\/\/[^\s]+)|(www\.[^\s]+)|([a-zA-Z0-9][-a-zA-Z0-9]*\.)+(com|org|net|edu|gov|mil|io|co|in|me|info|biz|us|uk|ca|au)\b/i;
  if (urlRegex.test(text)) {
    showCustomMessage('🛡️ Links and URLs are disabled in this secure chat.', 'error');
    return;
  }
  
  let currentChatName = localStorage.getItem('neet_chat_sender_name');
  if (!currentChatName) {
    currentChatName = 'Aspirant';
    localStorage.setItem('neet_chat_sender_name', currentChatName);
  }
  
  input.value = '';
  const chatCode = activeCode || 'NEET-PUBLIC-ROOM';
  const msgsRef = collection(db, COLLECTION, chatCode, 'messages');
  try {
    await addDoc(msgsRef, {
      senderUid: uid,
      senderName: currentChatName,
      text: text,
      time: new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}),
      createdAt: serverTimestamp()
    });
  } catch(e) {
    showCustomMessage('Failed to send message: ' + e.message, 'error');
  }
};

window.startEditMessage = function(msgId) {
  const bubble = document.getElementById(`msg-bubble-${msgId}`);
  if (!bubble) return;
  const msg = messagesList.find(m => m.id === msgId);
  if (!msg) return;
  bubble.innerHTML = `
    <div style="display:flex; gap:6px; flex-direction:column;">
      <textarea id="edit-input-${msgId}" style="width:100%; padding:6px; font-size:0.85rem; background:rgba(0,0,0,0.5); border:1px solid var(--bio-accent); border-radius:8px; color:#fff;" rows="2"></textarea>
      <div style="display:flex; gap:6px; justify-content:flex-end;">
        <button class="btn btn-primary" style="padding:4px 10px; font-size:0.75rem;" onclick="saveEditMessage('${msgId}')">Save</button>
        <button class="btn btn-secondary" style="padding:4px 10px; font-size:0.75rem;" onclick="renderChatMessages()">Cancel</button>
      </div>
    </div>
  `;
  const editInput = document.getElementById(`edit-input-${msgId}`);
  if (editInput) editInput.value = msg.text || '';
};

window.saveEditMessage = async function(msgId) {
  await waitForAuth();
  const input = document.getElementById(`edit-input-${msgId}`);
  if (!input) return;
  const newText = input.value.trim();
  if (!newText) return;
  
  const urlRegex = /(https?:\/\/[^\s]+)|(www\.[^\s]+)|([a-zA-Z0-9][-a-zA-Z0-9]*\.)+(com|org|net|edu|gov|mil|io|co|in|me|info|biz|us|uk|ca|au)\b/i;
  if (urlRegex.test(newText)) {
    showCustomMessage('🛡️ Links and URLs are disabled in this secure chat.', 'error');
    return;
  }

  const chatCode = activeCode || 'NEET-PUBLIC-ROOM';
  const msgRef = doc(db, COLLECTION, chatCode, 'messages', msgId);
  try {
    await updateDoc(msgRef, {
      text: newText
    });
    showCustomMessage('Message updated.', 'success');
  } catch(e) {
    showCustomMessage('Failed to update message: ' + e.message, 'error');
  }
};

window.deleteMessageForEveryone = async function(msgId) {
  await waitForAuth();
  const chatCode = activeCode || 'NEET-PUBLIC-ROOM';
  const msgRef = doc(db, COLLECTION, chatCode, 'messages', msgId);
  try {
    await deleteDoc(msgRef);
    showCustomMessage('Message deleted for everyone.', 'info');
  } catch(e) {
    showCustomMessage('Failed to delete message: ' + e.message, 'error');
  }
};

window.clearMyLocalChat = function() {
  const chatCode = activeCode || 'NEET-PUBLIC-ROOM';
  const hiddenKey = 'neet_hidden_msgs_' + chatCode;
  const allIds = messagesList.map(m => m.id);
  localStorage.setItem(hiddenKey, JSON.stringify(allIds));
  renderChatMessages();
  showCustomMessage('Chat cleared from your view.', 'info');
};

window.clearAllChatMessages = async function() {
  await waitForAuth();
  if (!messagesList.length) {
    showCustomMessage('Chat is already empty.', 'info');
    return;
  }
  openSecurityModal(
    'Clear All Chat For Everyone',
    'Are you sure you want to delete all chat messages for everyone in this room? This action cannot be undone.',
    '💥', async () => {
      const chatCode = activeCode || 'NEET-PUBLIC-ROOM';
      try {
        for (const msg of messagesList) {
          await deleteDoc(doc(db, COLLECTION, chatCode, 'messages', msg.id));
        }
        showCustomMessage('All chat messages cleared for everyone.', 'success');
      } catch(e) {
        showCustomMessage('Failed to clear chat: ' + e.message, 'error');
      }
    }, 'Clear All', true
  );
};

window.renderChatMessages = function() {
  const container = document.getElementById('messages-chat-box');
  if (!container) return;
  const chatCode = activeCode || 'NEET-PUBLIC-ROOM';
  const hiddenKey = 'neet_hidden_msgs_' + chatCode;
  let hiddenIds = [];
  try { hiddenIds = JSON.parse(localStorage.getItem(hiddenKey) || '[]'); } catch(e){}

  const visibleMessages = messagesList.filter(m => !hiddenIds.includes(m.id));

  if (!visibleMessages.length) {
    container.innerHTML = '<div style="text-align:center; color:var(--text-muted); margin:auto;">No messages yet. Start the conversation! 💬</div>';
    return;
  }
  container.innerHTML = visibleMessages.map(msg => {
    const isMe = msg.senderUid === currentUid;
    const timeStr = msg.createdAt?.toDate ? msg.createdAt.toDate().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}) : (msg.time || 'Just now');
    const safeName = escapeHtmlForChat(msg.senderName || 'Aspirant');
    const safeText = escapeHtmlForChat(msg.text || '');
    return `
      <div style="display:flex; flex-direction:column; align-items:${isMe ? 'flex-end' : 'flex-start'}; width:100%;">
        <div style="font-size:0.72rem; color:var(--bio-accent); margin-bottom:2px; font-weight:700;">
          👤 ${safeName} • ${timeStr}
        </div>
        <div id="msg-bubble-${msg.id}" style="background:${isMe ? 'rgba(236, 72, 153, 0.2)' : 'rgba(255, 255, 255, 0.08)'}; border:1px solid ${isMe ? 'var(--bio-accent)' : 'var(--glass-border)'}; border-radius:14px; padding:10px 14px; max-width:80%; word-break:break-word; font-size:0.9rem; position:relative;">
          <div>${safeText}</div>
          ${isMe ? `
            <div style="display:flex; gap:10px; justify-content:flex-end; margin-top:6px; border-top:1px solid rgba(255,255,255,0.1); padding-top:4px;">
              <button style="background:none; border:none; color:var(--bio-glow); font-size:0.75rem; cursor:pointer; font-weight:700;" onclick="startEditMessage('${msg.id}')">✏️ Edit</button>
              <button style="background:none; border:none; color:var(--danger); font-size:0.75rem; cursor:pointer; font-weight:700;" onclick="deleteMessageForEveryone('${msg.id}')">🗑️ Delete for everyone</button>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');
};

function escapeHtmlForChat(str) {
  return String(str == null ? '' : str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function scrollToBottomChat() {
  const container = document.getElementById('messages-chat-box');
  if (container) container.scrollTop = container.scrollHeight;
}

/* 📢 Section-change notifications for viewers */
const SECTION_LABELS = {
  bio11: 'Class 11 Biology', bio12: 'Class 12 Biology',
  phy11: 'Class 11 Physics', phy12: 'Class 12 Physics',
  chem11: 'Class 11 Chemistry', chem12: 'Class 12 Chemistry'
};
function sectionLabelForKey(key){
  if (key === '__custom_saved_notes' || key === '__mock_test_scores' || key === '__streak_dates' || key === '__theme_idx') return null;
  const chMatch = key.match(/^([a-z]+\d{2})-ch\d+-/);
  if (chMatch && SECTION_LABELS[chMatch[1]]) return SECTION_LABELS[chMatch[1]];
  if (key === 'student-name' || key.indexOf('target-score') === 0) return 'Profile Info';
  if (key === 'start-date') return 'Prep Start Date';
  if (key === 'personal-notes') return 'Dream Board & Affirmations';
  if (key.indexOf('__timer_') === 0) return 'Focus Timer';
  return null;
}
function notifyViewerOfSectionChanges(oldPayload, newPayload){
  if (activeRole !== 'viewer') return;
  if (!oldPayload) return;
  const changedSections = new Set();
  const allKeys = new Set([...Object.keys(oldPayload), ...Object.keys(newPayload)]);
  allKeys.forEach(key => {
    if (oldPayload[key] === newPayload[key]) return;
    const label = sectionLabelForKey(key);
    if (label) changedSections.add(label);
  });
  if (changedSections.size === 0) return;
  const list = Array.from(changedSections);
  if (list.length <= 3){
    list.forEach((label, i) => {
      setTimeout(() => showCustomMessage(`✏️ ${label} updated by owner`, 'info'), i * 350);
    });
  } else {
    showCustomMessage(`✏️ Owner updated ${list.length} sections`, 'info');
  }
}

let unsubscribePresence = null;
let presenceLastSeenMap = {};
let presenceStaleCheckInterval = null;
let viewerPresenceThrottleTimer = null;
let viewerHeartbeatInterval = null;
const PRESENCE_STALE_MS = 20000;
const presenceBadge = document.getElementById('viewer-presence-badge');
const presenceCountLabel = document.getElementById('viewer-presence-count');

const codeInput = document.getElementById('tracker-code-input');
const btnConnect = document.getElementById('btn-connect-code');
const btnDisconnect = document.getElementById('btn-disconnect-code');
const btnCreate = document.getElementById('btn-create-code');
const btnCopyLink = document.getElementById('btn-copy-link');
const btnRevoke = document.getElementById('btn-revoke-code');
const statusDot = document.getElementById('sync-status-dot');
const statusText = document.getElementById('sync-status-text');

const MODULE_INPUT_SELECTOR = 'input:not([type="file"]):not(#tracker-code-input):not(#mt-name):not(#mt-date):not(#mt-phy):not(#mt-chem):not(#mt-bio):not(#chat-input-text):not(#chat-sender-name-input), textarea:not(#new-note-text)';

function codeSpan(code){
  return `<span class="code-highlight">${code}</span>`;
}

function setSyncUI(state, label){
  statusDot.className = 'sync-status-dot' + (state === 'owner' ? ' synced' : state === 'viewer' ? ' viewer' : '');
  statusText.innerHTML = label;
  statusText.classList.toggle('connected-live', state === 'viewer');
  const isViewer = state === 'viewer';
  document.body.classList.toggle('sync-viewer-mode', isViewer);
  document.querySelectorAll(MODULE_INPUT_SELECTOR).forEach(el => { el.disabled = isViewer; });
  document.querySelectorAll('.date-badge-btn').forEach(btn => { btn.disabled = isViewer; btn.style.pointerEvents = isViewer ? 'none' : ''; });
  btnCopyLink.style.display = (state === 'owner' || state === 'viewer') ? 'inline-flex' : 'none';
  btnRevoke.style.display = (state === 'owner') ? 'inline-flex' : 'none';
  btnDisconnect.style.display = isViewer ? 'inline-flex' : 'none';
  document.getElementById('btn-theme-switcher').style.display = isViewer ? 'none' : 'inline-flex';
}

function makeReadableCode(){
  const bytes = new Uint32Array(10);
  crypto.getRandomValues(bytes);
  const chars = '0123456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  let rand = '';
  for (let i=0;i<10;i++) rand += chars[bytes[i] % chars.length];
  return `NEET-${rand.slice(0,5)}-${rand.slice(5)}`;
}

function attachPresenceListener(code){
  detachPresenceListener();
  const presenceRef = collection(db, COLLECTION, code, 'presence');
  unsubscribePresence = onSnapshot(presenceRef, (snap) => {
    snap.docChanges().forEach((change) => {
      if (change.type === 'removed'){ 
        delete presenceLastSeenMap[change.doc.id]; 
        updatePresenceBadgeState();
        return; 
      }
      const data = change.doc.data();
      const ts = (data.lastActivity && data.lastActivity.toMillis) ? data.lastActivity.toMillis() : Date.now();
      presenceLastSeenMap[change.doc.id] = ts;
      flashPresenceBadge();
    });
    updatePresenceBadgeState();
  }, (err) => { console.warn('Presence listener error:', err.message); });
  presenceStaleCheckInterval = setInterval(updatePresenceBadgeState, 4000);
}
function updatePresenceBadgeState(){
  const now = Date.now();
  const activeUids = Object.keys(presenceLastSeenMap).filter(uid => (now - presenceLastSeenMap[uid]) < PRESENCE_STALE_MS);
  if (activeUids.length > 0){
    presenceBadge.classList.add('show');
    presenceCountLabel.innerText = activeUids.length > 1 ? `Viewing (${activeUids.length})` : 'Viewing';
  } else {
    presenceBadge.classList.remove('show');
  }
}
function flashPresenceBadge(){
  presenceBadge.classList.add('show');
  presenceBadge.classList.remove('pulse-now');
  void presenceBadge.offsetWidth;
  presenceBadge.classList.add('pulse-now');
}
function detachPresenceListener(){
  if (unsubscribePresence){ unsubscribePresence(); unsubscribePresence = null; }
  clearInterval(presenceStaleCheckInterval);
  presenceLastSeenMap = {};
  presenceBadge.classList.remove('show','pulse-now');
}

function startViewerPresence(code){
  stopViewerPresence();
  const pushPresence = () => {
    if (activeRole !== 'viewer' || activeCode !== code || !currentUid) return;
    setDoc(doc(db, COLLECTION, code, 'presence', currentUid), {
      lastActivity: serverTimestamp()
    }, { merge: true }).catch(() => {});
  };
  pushPresence();
  viewerHeartbeatInterval = setInterval(pushPresence, 12000);
  const throttledPing = () => {
    if (viewerPresenceThrottleTimer) return;
    pushPresence();
    viewerPresenceThrottleTimer = setTimeout(() => { viewerPresenceThrottleTimer = null; }, 4000);
  };
  window._presenceActivityHandler = throttledPing;
  ['scroll','touchstart','touchmove','click','mousemove'].forEach(evt => {
    window.addEventListener(evt, throttledPing, { passive: true });
  });
}
function stopViewerPresence(){
  clearInterval(viewerHeartbeatInterval);
  if (window._presenceActivityHandler){
    ['scroll','touchstart','touchmove','click','mousemove'].forEach(evt => {
      window.removeEventListener(evt, window._presenceActivityHandler);
    });
    window._presenceActivityHandler = null;
  }
}

async function createShareableTracker(){
  await waitForAuth();
  let code = (codeInput.value || '').trim().toUpperCase().replace(/[^A-Z0-9-]/g,'');
  if (!code) code = makeReadableCode();

  const ref = doc(db, COLLECTION, code);
  const existing = await getDoc(ref);
  if (existing.exists()){
    showCustomMessage('That code is already taken — try another or leave blank for a random one.', 'error');
    return;
  }

  const payload = collectFullPayload();
  await setDoc(ref, {
    ownerUid: currentUid,
    payload,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });

  activeCode = code; activeRole = 'owner';
  localStorage.setItem(LS_CODE_KEY, activeCode);
  localStorage.setItem(LS_ROLE_KEY, activeRole);
  codeInput.value = activeCode;
  setSyncUI('owner', `☁️ Synced as owner · ${codeSpan(activeCode)}`);
  showCustomMessage(`Shareable code created: ${activeCode} 🌸`, 'success');
  attachLiveListener(code);
  attachPresenceListener(code);
  setupMessagesListener();
}

async function connectToCode(){
  try {
    await waitForAuth();
    const code = (codeInput.value || '').trim().toUpperCase().replace(/[^A-Z0-9-]/g,'');
    if (!code){ showCustomMessage('Enter a tracker code first.', 'error'); return; }

    const ref = doc(db, COLLECTION, code);
    const snap = await getDoc(ref);
    if (!snap.exists()){
      showCustomMessage('No tracker found with that code.', 'error');
      return;
    }
    const data = snap.data();
    const isOwner = data.ownerUid === currentUid;

    // Backup viewer's own local state before connecting as viewer
    if (!isOwner && activeRole !== 'viewer') {
      const localBackup = collectFullPayload();
      localStorage.setItem('neet_viewer_original_local_progress', JSON.stringify(localBackup));
    }

    activeCode = code; activeRole = isOwner ? 'owner' : 'viewer';
    localStorage.setItem(LS_CODE_KEY, activeCode);
    localStorage.setItem(LS_ROLE_KEY, activeRole);

    applyPayloadToDom(data.payload || {});
    setSyncUI(activeRole, isOwner
      ? `☁️ Synced as owner · ${codeSpan(activeCode)}`
      : `✅ Connected · ${codeSpan(activeCode)}`);
    showCustomMessage(isOwner ? 'Reconnected as owner ✨' : 'Connected — read-only view 👀', 'success');
    attachLiveListener(code);
    detachPresenceListener();
    stopViewerPresence();
    if (isOwner) attachPresenceListener(code); else startViewerPresence(code);
    setupMessagesListener();
  } catch(e) {
    showCustomMessage('Connection failed: ' + e.message, 'error');
  }
}

function attachLiveListener(code){
  if (unsubscribeLive) unsubscribeLive();
  lastViewerPayload = null;
  const ref = doc(db, COLLECTION, code);
  unsubscribeLive = onSnapshot(ref, { includeMetadataChanges: true }, (snap) => {
    if (!snap.exists()){
      if (activeRole === 'viewer' && activeCode === code) handleTrackerRevoked();
      return;
    }
    if (snap.metadata.hasPendingWrites) return;
    const data = snap.data();
    const newPayload = data.payload || {};
    notifyViewerOfSectionChanges(lastViewerPayload, newPayload);
    lastViewerPayload = newPayload;
    if (activeRole === 'viewer' || document.activeElement === document.body){
      applyPayloadToDom(newPayload);
    }
    if (activeRole === 'viewer'){
      mirrorTimerFromPayload(newPayload);
    }
  }, (err) => {
    showCustomMessage('Live sync error: ' + err.message, 'error');
  });
}

function handleTrackerRevoked(){
  if (unsubscribeLive) unsubscribeLive();
  stopViewerPresence();
  activeRole = null; activeCode = null;
  localStorage.removeItem(LS_CODE_KEY);
  localStorage.removeItem(LS_ROLE_KEY);
  codeInput.value = '';
  setSyncUI(null, '❌ Disconnected — code revoked by owner');
  showCustomMessage('🔌 Disconnected — the owner revoked this code.', 'error');
  openSecurityModal(
    '🔌 Disconnected',
    "The tracker owner revoked this code, so this live view has ended. Ask them for the new code or link if you'd like to keep following their progress.",
    '🔌', () => {}, 'OK', false
  );
  setTimeout(() => {
    window.location.href = window.location.origin + window.location.pathname;
  }, 1800);
}

async function disconnectFromViewing(){
  if (activeRole !== 'viewer') return;
  if (unsubscribeLive) unsubscribeLive();
  stopViewerPresence();
  
  if (activeCode && currentUid){
    try {
      await deleteDoc(doc(db, COLLECTION, activeCode, 'presence', currentUid));
    } catch(e){}
  }

  activeRole = null; activeCode = null;
  localStorage.removeItem(LS_CODE_KEY);
  localStorage.removeItem(LS_ROLE_KEY);

  // Restore viewer's own local progress backup
  const backupJson = localStorage.getItem('neet_viewer_original_local_progress');
  if (backupJson) {
    try {
      const backupPayload = JSON.parse(backupJson);
      document.body.classList.remove('sync-viewer-mode');
      applyPayloadToDom(backupPayload);
      localStorage.removeItem('neet_viewer_original_local_progress');
    } catch(e){}
  }

  setSyncUI(null, '🔌 Disconnected — local progress restored');
  showCustomMessage('🔌 Disconnected — your local progress has been restored.', 'success');
  setTimeout(() => {
    window.location.href = window.location.origin + window.location.pathname;
  }, 600);
}

function scheduleCloudPush(immediate){
  if (activeRole !== 'owner' || !activeCode) return;
  clearTimeout(cloudPushTimer);
  const run = async () => {
    try {
      await updateDoc(doc(db, COLLECTION, activeCode), {
        payload: collectFullPayload(),
        updatedAt: serverTimestamp()
      });
    } catch(err){
      showCustomMessage('Cloud save failed: ' + err.message, 'error');
    }
  };
  if (immediate) run(); else cloudPushTimer = setTimeout(run, 500);
}

function persistDateToCloud(){ scheduleCloudPush(true); }

async function revokeAndRegenerateCode(){
  if (activeRole !== 'owner' || !activeCode) return;
  const oldCode = activeCode;
  const newCode = makeReadableCode();
  try {
    await setDoc(doc(db, COLLECTION, newCode), {
      ownerUid: currentUid,
      payload: collectFullPayload(),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    await deleteDoc(doc(db, COLLECTION, oldCode));
  } catch(err){
    showCustomMessage('Could not regenerate code: ' + err.message, 'error');
    return;
  }
  if (unsubscribeLive) unsubscribeLive();
  activeCode = newCode; activeRole = 'owner';
  localStorage.setItem(LS_CODE_KEY, activeCode);
  localStorage.setItem(LS_ROLE_KEY, activeRole);
  codeInput.value = activeCode;
  setSyncUI('owner', `☁️ Synced as owner · ${codeSpan(activeCode)}`);
  showCustomMessage(`Old code revoked. New code: ${activeCode} — reshare this one 🔒`, 'success');
  attachLiveListener(newCode);
  attachPresenceListener(newCode);
  setupMessagesListener();
}

btnCreate.addEventListener('click', () => {
  openSecurityModal(
    'Create Shareable Tracker',
    'This uploads your current progress to the cloud under a new code. Anyone with the code can view it (read-only). Continue?',
    '☁️', createShareableTracker, 'Create', false
  );
});
btnConnect.addEventListener('click', connectToCode);
btnDisconnect.addEventListener('click', disconnectFromViewing);
btnRevoke.addEventListener('click', () => {
  openSecurityModal(
    'Revoke & Regenerate Code',
    `This immediately deletes "${activeCode}" — anyone who had that code (or link) loses access from now on — and issues you a brand-new code with the same progress. Use this if you shared the code somewhere you regret. Continue?`,
    '🔒', revokeAndRegenerateCode, 'Revoke & Regenerate', true
  );
});
btnCopyLink.addEventListener('click', () => {
  if (!activeCode) return;
  const url = `${location.origin}${location.pathname}?code=${encodeURIComponent(activeCode)}`;
  navigator.clipboard.writeText(url).then(() => {
    showCustomMessage('Shareable link copied! 🔗', 'success');
  }).catch(() => {
    showCustomMessage(`Link: ${url}`, 'info');
  });
});

(async function initCloudSync(){
  await waitForAuth();
  const params = new URLSearchParams(window.location.search);
  const urlCode = params.get('code');

  if (urlCode){
    const localBackup = collectFullPayload();
    localStorage.setItem('neet_viewer_original_local_progress', JSON.stringify(localBackup));

    codeInput.value = urlCode.toUpperCase();
    await connectToCode();
    setupMessagesListener();
    return;
  }
  if (activeCode){
    codeInput.value = activeCode;
    const ref = doc(db, COLLECTION, activeCode);
    const snap = await getDoc(ref);
    if (snap.exists()){
      const data = snap.data();
      const isOwner = data.ownerUid === currentUid;
      activeRole = isOwner ? 'owner' : 'viewer';
      localStorage.setItem(LS_ROLE_KEY, activeRole);
      applyPayloadToDom(data.payload || {});
      setSyncUI(activeRole, isOwner ? `☁️ Synced as owner · ${codeSpan(activeCode)}` : `✅ Connected · ${codeSpan(activeCode)}`);
      attachLiveListener(activeCode);
      if (isOwner) attachPresenceListener(activeCode); else startViewerPresence(activeCode);
    }
  }
  setupMessagesListener();
})();

window.scheduleCloudPush = scheduleCloudPush;
window.persistDateToCloud = persistDateToCloud;
