// Initialize API objects
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
const synth = window.speechSynthesis;

const textBox = document.getElementById('text-box');
const sttBtn = document.getElementById('stt-btn');
const ttsBtn = document.getElementById('tts-btn');
const clearBtn = document.getElementById('clear-btn');
const voiceSelect = document.getElementById('voice-select');

let voices = [];

// --- VOICE TO TEXT (Speech Recognition) ---
recognition.onstart = () => {
    sttBtn.innerText = "Listening...";
    sttBtn.style.backgroundColor = "#ffcc00";
};

recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    textBox.value += transcript;
};

recognition.onend = () => {
    sttBtn.innerText = "🎤 Start Listening";
    sttBtn.style.backgroundColor = "#ff4b2b";
};

sttBtn.addEventListener('click', () => {
    recognition.start();
});


// --- TEXT TO VOICE (Speech Synthesis) ---
function loadVoices() {
    voices = synth.getVoices();
    voiceSelect.innerHTML = voices
        .map((voice, i) => `<option value="${i}">${voice.name} (${voice.lang})</option>`)
        .join('');
}

// Voices are loaded asynchronously
if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = loadVoices;
}

ttsBtn.addEventListener('click', () => {
    if (synth.speaking) {
        console.error("Already speaking...");
        return;
    }
    if (textBox.value !== "") {
        const utterThis = new SpeechSynthesisUtterance(textBox.value);
        utterThis.voice = voices[voiceSelect.value];
        synth.speak(utterThis);
    }
});

// --- UTILS ---
clearBtn.addEventListener('click', () => {
    textBox.value = "";
});