
// =====================================
// CIVICVOICE AI - JAVASCRIPT
// =====================================

const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const chatArea = document.getElementById("chatArea");
const messagesContainer = document.getElementById("messagesContainer");
const welcomeScreen = document.getElementById("welcomeScreen");
const newChatBtn = document.getElementById("newChatBtn");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");
const chatHistory = document.getElementById("chatHistory");
const micBtn = document.getElementById("micBtn");

let conversations = JSON.parse(
    localStorage.getItem("civicVoiceChats") || "[]"
);

let currentChatId = null;


// =====================================
// SAVE CONVERSATIONS
// =====================================

function saveConversations() {
    localStorage.setItem(
        "civicVoiceChats",
        JSON.stringify(conversations)
    );
}


// =====================================
// DISPLAY MESSAGES
// =====================================


// =====================================
// DISPLAY MESSAGES WITH SPEAKER BUTTON
// =====================================

function addMessage(message, sender) {

    welcomeScreen.style.display = "none";

    const messageDiv = document.createElement("div");

    messageDiv.classList.add(
        "message",
        sender === "user" ? "user-message" : "ai-message"
    );

    const messageText = document.createElement("span");
    messageText.textContent = message;

    messageDiv.appendChild(messageText);

    // Add speaker button only to AI messages
    if (sender === "ai") {

        const speakerBtn = document.createElement("button");

        speakerBtn.className = "speak-btn";
        speakerBtn.type = "button";
        speakerBtn.textContent = "🔊";
        speakerBtn.title = "Listen to AI response";

        speakerBtn.addEventListener("click", () => {
            speakMessage(message);
        });

        messageDiv.appendChild(speakerBtn);
    }

    messagesContainer.appendChild(messageDiv);

    chatArea.scrollTop = chatArea.scrollHeight;
}


// =====================================
// CREATE NEW CHAT
// =====================================

function createNewChat() {

    currentChatId = Date.now().toString();

    conversations.push({
        id: currentChatId,
        title: "New Conversation",
        messages: []
    });

    messagesContainer.innerHTML = "";

    welcomeScreen.style.display = "block";

    saveConversations();
    renderChatHistory();
}


// =====================================
// SEND MESSAGE
// =====================================

async function sendMessage() {

    const message = messageInput.value.trim();

    if (!message) return;

    if (!currentChatId) {
        createNewChat();
    }

    const chat = conversations.find(
        item => item.id === currentChatId
    );

    if (!chat) return;

    chat.messages.push({
        sender: "user",
        text: message
    });

    if (chat.messages.length === 1) {
        chat.title = message.substring(0, 25);
    }

    addMessage(message, "user");

    messageInput.value = "";

    saveConversations();
    renderChatHistory();

    // Temporary response until backend is connected
    showTyping();

    setTimeout(() => {

        removeTyping();

        const reply =
            "Thank you for sharing your thoughts with CivicVoice AI! " +
            "Your message has been received. The AI backend will be " +
            "connected in the next development stage.";

        chat.messages.push({
            sender: "ai",
            text: reply
        });

        addMessage(reply, "ai");

        saveConversations();

    }, 1000);
}


// =====================================
// TYPING INDICATOR
// =====================================

function showTyping() {

    const typing = document.createElement("div");

    typing.id = "typingIndicator";
    typing.className = "message ai-message";
    typing.textContent = "CivicVoice AI is typing...";

    messagesContainer.appendChild(typing);
}

function removeTyping() {

    const typing = document.getElementById("typingIndicator");

    if (typing) {
        typing.remove();
    }
}


// =====================================
// CHAT HISTORY
// =====================================

function renderChatHistory() {

    chatHistory.innerHTML = "";

    conversations.forEach(chat => {

        const item = document.createElement("div");

        item.className = "history-item";
        item.textContent = chat.title;

        item.addEventListener("click", () => {
            openChat(chat.id);
        });

        chatHistory.appendChild(item);

    });
}


// =====================================
// OPEN OLD CHAT
// =====================================

function openChat(id) {

    const chat = conversations.find(
        item => item.id === id
    );

    if (!chat) return;

    currentChatId = id;

    messagesContainer.innerHTML = "";

    welcomeScreen.style.display = "none";

    if (chat.messages.length === 0) {
        welcomeScreen.style.display = "block";
    }

    chat.messages.forEach(message => {
        addMessage(message.text, message.sender);
    });

}


// =====================================
// NEW CHAT BUTTON
// =====================================

newChatBtn.addEventListener("click", () => {

    currentChatId = null;

    messagesContainer.innerHTML = "";

    welcomeScreen.style.display = "block";

});


// =====================================
// CLEAR HISTORY
// =====================================

clearHistoryBtn.addEventListener("click", () => {

    const confirmed = confirm(
        "Are you sure you want to clear all conversations?"
    );

    if (!confirmed) return;

    conversations = [];
    currentChatId = null;

    messagesContainer.innerHTML = "";

    welcomeScreen.style.display = "block";

    saveConversations();
    renderChatHistory();

});


// =====================================
// SEND BUTTON
// =====================================

sendBtn.addEventListener("click", sendMessage);


// =====================================
// ENTER KEY
// =====================================

messageInput.addEventListener("keydown", event => {

    if (event.key === "Enter" && !event.shiftKey) {

        event.preventDefault();

        sendMessage();

    }

});


// =====================================
// SUGGESTION CARDS
// =====================================

document.querySelectorAll(".suggestion-card").forEach(card => {

    card.addEventListener("click", () => {

        messageInput.value = card.dataset.message;

        sendMessage();

    });

});


// =====================================
// VOICE INPUT
// =====================================

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (SpeechRecognition) {

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    micBtn.addEventListener("click", () => {

        try {
            recognition.start();
            micBtn.textContent = "🎙️";
        } catch (error) {
            console.log("Voice recognition is already running.");
        }

    });

    recognition.onresult = event => {

        const transcript =
            event.results[0][0].transcript;

        messageInput.value = transcript;

        micBtn.textContent = "🎤";

    };

    recognition.onerror = () => {
        micBtn.textContent = "🎤";
        alert("Voice recognition could not start. Please try again.");
    };

    recognition.onend = () => {
        micBtn.textContent = "🎤";
    };

} else {

    micBtn.addEventListener("click", () => {
        alert("Voice input is not supported in this browser.");
    });

}


// =====================================
// AI VOICE OUTPUT
// =====================================



function speakMessage(text) {

    if (!("speechSynthesis" in window)) {
        alert("Speech output is not supported.");
        return;
    }

    // Stop previous speech
    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = "en-US";
    speech.volume = 1;
    speech.rate = 1;
    speech.pitch = 1;

    speech.onstart = () => {
        console.log("CivicVoice AI speech started!");
    };

    speech.onend = () => {
        console.log("Speech completed!");
    };

    speech.onerror = (event) => {
        console.error("Speech error:", event.error);
    };

    // Start speaking after cancellation
    setTimeout(() => {
        window.speechSynthesis.speak(speech);
    }, 150);
}


// STOP SPEECH

const stopSpeechBtn =
    document.getElementById("stopSpeechBtn");

if (stopSpeechBtn) {
    stopSpeechBtn.addEventListener("click", () => {
        window.speechSynthesis.cancel();
    });
}

// =====================================
// INITIALIZE DASHBOARD
// =====================================

renderChatHistory();

if (conversations.length > 0) {

    openChat(conversations[conversations.length - 1].id);

}
