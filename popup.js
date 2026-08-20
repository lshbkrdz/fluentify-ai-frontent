const LANGUAGES = [
  { code: "af", name: "Afrikaans", flag: "🇿🇦" },
  { code: "sq", name: "Albanian", flag: "🇦🇱" },
  { code: "am", name: "Amharic", flag: "🇪🇹" },
  { code: "ar", name: "Arabic", flag: "🇸🇦" },
  { code: "hy", name: "Armenian", flag: "🇦🇲" },
  { code: "az", name: "Azerbaijani", flag: "🇦🇿" },
  { code: "eu", name: "Basque", flag: "🇪🇸" },
  { code: "be", name: "Belarusian", flag: "🇧🇾" },
  { code: "bn", name: "Bengali", flag: "🇧🇩" },
  { code: "bs", name: "Bosnian", flag: "🇧🇦" },
  { code: "bg", name: "Bulgarian", flag: "🇧🇬" },
  { code: "my", name: "Burmese", flag: "🇲🇲" },
  { code: "ca", name: "Catalan", flag: "🇪🇸" },
  { code: "ceb", name: "Cebuano", flag: "🇵🇭" },
  { code: "zh", name: "Chinese", flag: "🇨🇳" },
  { code: "zh-TW", name: "Chinese Traditional", flag: "🇹🇼" },
  { code: "co", name: "Corsican", flag: "🇫🇷" },
  { code: "hr", name: "Croatian", flag: "🇭🇷" },
  { code: "cs", name: "Czech", flag: "🇨🇿" },
  { code: "da", name: "Danish", flag: "🇩🇰" },
  { code: "nl", name: "Dutch", flag: "🇳🇱" },
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "eo", name: "Esperanto", flag: "🌐" },
  { code: "et", name: "Estonian", flag: "🇪🇪" },
  { code: "fi", name: "Finnish", flag: "🇫🇮" },
  { code: "fr", name: "French", flag: "🇫🇷" },
  { code: "fy", name: "Frisian", flag: "🇳🇱" },
  { code: "gl", name: "Galician", flag: "🇪🇸" },
  { code: "ka", name: "Georgian", flag: "🇬🇪" },
  { code: "de", name: "German", flag: "🇩🇪" },
  { code: "el", name: "Greek", flag: "🇬🇷" },
  { code: "gu", name: "Gujarati", flag: "🇮🇳" },
  { code: "ht", name: "Haitian Creole", flag: "🇭🇹" },
  { code: "ha", name: "Hausa", flag: "🇳🇬" },
  { code: "haw", name: "Hawaiian", flag: "🇺🇸" },
  { code: "he", name: "Hebrew", flag: "🇮🇱" },
  { code: "hi", name: "Hindi", flag: "🇮🇳" },
  { code: "hmn", name: "Hmong", flag: "🌐" },
  { code: "hu", name: "Hungarian", flag: "🇭🇺" },
  { code: "is", name: "Icelandic", flag: "🇮🇸" },
  { code: "ig", name: "Igbo", flag: "🇳🇬" },
  { code: "id", name: "Indonesian", flag: "🇮🇩" },
  { code: "ga", name: "Irish", flag: "🇮🇪" },
  { code: "it", name: "Italian", flag: "🇮🇹" },
  { code: "ja", name: "Japanese", flag: "🇯🇵" },
  { code: "jv", name: "Javanese", flag: "🇮🇩" },
  { code: "kn", name: "Kannada", flag: "🇮🇳" },
  { code: "kk", name: "Kazakh", flag: "🇰🇿" },
  { code: "km", name: "Khmer", flag: "🇰🇭" },
  { code: "rw", name: "Kinyarwanda", flag: "🇷🇼" },
  { code: "ko", name: "Korean", flag: "🇰🇷" },
  { code: "ku", name: "Kurdish", flag: "🇹🇯" },
  { code: "ky", name: "Kyrgyz", flag: "🇰🇬" },
  { code: "lo", name: "Lao", flag: "🇱🇦" },
  { code: "la", name: "Latin", flag: "🇻🇦" },
  { code: "lv", name: "Latvian", flag: "🇱🇻" },
  { code: "lt", name: "Lithuanian", flag: "🇱🇹" },
  { code: "lb", name: "Luxembourgish", flag: "🇱🇺" },
  { code: "mk", name: "Macedonian", flag: "🇲🇰" },
  { code: "mg", name: "Malagasy", flag: "🇲🇬" },
  { code: "ms", name: "Malay", flag: "🇲🇾" },
  { code: "ml", name: "Malayalam", flag: "🇮🇳" },
  { code: "mt", name: "Maltese", flag: "🇲🇹" },
  { code: "mi", name: "Maori", flag: "🇳🇿" },
  { code: "mr", name: "Marathi", flag: "🇮🇳" },
  { code: "mn", name: "Mongolian", flag: "🇲🇳" },
  { code: "ne", name: "Nepali", flag: "🇳🇵" },
  { code: "no", name: "Norwegian", flag: "🇳🇴" },
  { code: "ny", name: "Nyanja", flag: "🇲🇼" },
  { code: "or", name: "Odia", flag: "🇮🇳" },
  { code: "ps", name: "Pashto", flag: "🇦🇫" },
  { code: "fa", name: "Persian", flag: "🇮🇷" },
  { code: "pl", name: "Polish", flag: "🇵🇱" },
  { code: "pt", name: "Portuguese", flag: "🇵🇹" },
  { code: "pa", name: "Punjabi", flag: "🇮🇳" },
  { code: "ro", name: "Romanian", flag: "🇷🇴" },
  { code: "ru", name: "Russian", flag: "🇷🇺" },
  { code: "sm", name: "Samoan", flag: "🇼🇸" },
  { code: "gd", name: "Scots Gaelic", flag: "🏴" },
  { code: "sr", name: "Serbian", flag: "🇷🇸" },
  { code: "st", name: "Sesotho", flag: "🇱🇸" },
  { code: "sn", name: "Shona", flag: "🇿🇼" },
  { code: "sd", name: "Sindhi", flag: "🇵🇰" },
  { code: "si", name: "Sinhala", flag: "🇱🇰" },
  { code: "sk", name: "Slovak", flag: "🇸🇰" },
  { code: "sl", name: "Slovenian", flag: "🇸🇮" },
  { code: "so", name: "Somali", flag: "🇸🇴" },
  { code: "es", name: "Spanish", flag: "🇪🇸" },
  { code: "su", name: "Sundanese", flag: "🇮🇩" },
  { code: "sw", name: "Swahili", flag: "🇰🇪" },
  { code: "sv", name: "Swedish", flag: "🇸🇪" },
  { code: "tl", name: "Tagalog", flag: "🇵🇭" },
  { code: "tg", name: "Tajik", flag: "🇹🇯" },
  { code: "ta", name: "Tamil", flag: "🇮🇳" },
  { code: "tt", name: "Tatar", flag: "🇷🇺" },
  { code: "te", name: "Telugu", flag: "🇮🇳" },
  { code: "th", name: "Thai", flag: "🇹🇭" },
  { code: "tr", name: "Turkish", flag: "🇹🇷" },
  { code: "tk", name: "Turkmen", flag: "🇹🇲" },
  { code: "uk", name: "Ukrainian", flag: "🇺🇦" },
  { code: "ur", name: "Urdu", flag: "🇵🇰" },
  { code: "ug", name: "Uyghur", flag: "🇨🇳" },
  { code: "uz", name: "Uzbek", flag: "🇺🇿" },
  { code: "vi", name: "Vietnamese", flag: "🇻🇳" },
  { code: "cy", name: "Welsh", flag: "🏴" },
  { code: "xh", name: "Xhosa", flag: "🇿🇦" },
  { code: "yi", name: "Yiddish", flag: "🌐" },
  { code: "yo", name: "Yoruba", flag: "🇳🇬" },
  { code: "zu", name: "Zulu", flag: "🇿🇦" }
];

const myLanguageEl = document.getElementById("myLanguage");
const otherLanguageEl = document.getElementById("otherLanguage");
const speakerGenderEl = document.getElementById("speakerGender");
const myLanguageSuggestionsEl = document.getElementById("myLanguageSuggestions");
const otherLanguageSuggestionsEl = document.getElementById("otherLanguageSuggestions");
const saveBtn = document.getElementById("saveBtn");
const applyBtn = document.getElementById("applyBtn");
const statusEl = document.getElementById("status");

const toneCheckbox = document.getElementById("toneCheckbox");
const toneOptions = document.getElementById("toneOptions");
const formalCheckbox = document.getElementById("formalCheckbox");
const naturalCheckbox = document.getElementById("naturalCheckbox");
const grammarCheckbox = document.getElementById("grammarCheckbox");

function findLanguageByName(name) {
  const normalized = name.trim().toLowerCase();
  return LANGUAGES.find((language) => language.name.toLowerCase() === normalized);
}

function filterLanguages(query) {
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    return LANGUAGES.slice(0, 12);
  }

  return LANGUAGES.filter((language) => {
    return (
      language.name.toLowerCase().includes(normalized) ||
      language.code.toLowerCase().includes(normalized)
    );
  }).slice(0, 12);
}

function getFlagCountryCode(flag) {
  const codePoints = [...flag].map((char) => char.codePointAt(0));

  if (
    codePoints.length !== 2 ||
    codePoints.some((codePoint) => codePoint < 0x1f1e6 || codePoint > 0x1f1ff)
  ) {
    return "";
  }

  return codePoints
    .map((codePoint) => String.fromCharCode(codePoint - 0x1f1e6 + 97))
    .join("");
}

function closeSuggestions(suggestionsEl) {
  suggestionsEl.classList.add("hidden");
  suggestionsEl.innerHTML = "";
}

function closeAllSuggestions() {
  closeSuggestions(myLanguageSuggestionsEl);
  closeSuggestions(otherLanguageSuggestionsEl);
}

function selectLanguage(inputEl, suggestionsEl, language) {
  inputEl.value = language.name;
  inputEl.dataset.languageCode = language.code;
  closeSuggestions(suggestionsEl);
}

function setActiveSuggestion(suggestionsEl, activeIndex) {
  const items = [...suggestionsEl.querySelectorAll(".suggestion-item")];

  items.forEach((item, index) => {
    item.classList.toggle("active", index === activeIndex);
    if (index === activeIndex) {
      item.scrollIntoView({ block: "nearest" });
    }
  });
}

function renderSuggestions(inputEl, suggestionsEl, query) {
  const matches = filterLanguages(query);
  suggestionsEl.innerHTML = "";
  suggestionsEl.dataset.activeIndex = "-1";

  if (matches.length === 0) {
    closeSuggestions(suggestionsEl);
    return;
  }

  matches.forEach((language) => {
    const item = document.createElement("div");
    item.className = "suggestion-item";
    item.setAttribute("role", "option");
    item.dataset.code = language.code;
    item.dataset.name = language.name;

    const flag = document.createElement("span");
    flag.className = "suggestion-flag";

    const flagCountryCode = getFlagCountryCode(language.flag);

    if (flagCountryCode) {
      const flagImage = document.createElement("img");
      flagImage.className = "suggestion-flag-image";
      flagImage.src = `https://flagcdn.com/w40/${flagCountryCode}.png`;
      flagImage.alt = "";
      flagImage.loading = "lazy";
      flag.appendChild(flagImage);
    } else {
      flag.textContent = language.flag;
    }

    const name = document.createElement("span");
    name.className = "suggestion-name";
    name.textContent = language.name;

    const code = document.createElement("span");
    code.className = "suggestion-code";
    code.textContent = language.code;

    item.append(flag, name, code);

    item.addEventListener("mousedown", (event) => {
      event.preventDefault();
      selectLanguage(inputEl, suggestionsEl, language);
    });

    suggestionsEl.appendChild(item);
  });

  suggestionsEl.classList.remove("hidden");
}

function setupLanguageAutocomplete(inputEl, suggestionsEl) {
  inputEl.addEventListener("input", () => {
    const selectedLanguage = findLanguageByName(inputEl.value);
    inputEl.dataset.languageCode = selectedLanguage?.code || "";
    renderSuggestions(inputEl, suggestionsEl, inputEl.value);
  });

  inputEl.addEventListener("focus", () => {
    renderSuggestions(inputEl, suggestionsEl, inputEl.value);
  });

  inputEl.addEventListener("keydown", (event) => {
    if (suggestionsEl.classList.contains("hidden")) {
      return;
    }

    const items = [...suggestionsEl.querySelectorAll(".suggestion-item")];
    if (items.length === 0) return;

    const currentIndex = Number(suggestionsEl.dataset.activeIndex || "-1");

    if (event.key === "ArrowDown") {
      event.preventDefault();
      const nextIndex = currentIndex >= items.length - 1 ? 0 : currentIndex + 1;
      suggestionsEl.dataset.activeIndex = String(nextIndex);
      setActiveSuggestion(suggestionsEl, nextIndex);
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      const nextIndex = currentIndex <= 0 ? items.length - 1 : currentIndex - 1;
      suggestionsEl.dataset.activeIndex = String(nextIndex);
      setActiveSuggestion(suggestionsEl, nextIndex);
    }

    if (event.key === "Enter") {
      const activeIndex = Number(suggestionsEl.dataset.activeIndex || "-1");

      if (activeIndex >= 0 && items[activeIndex]) {
        event.preventDefault();
        const language = LANGUAGES.find((item) => item.code === items[activeIndex].dataset.code);
        if (language) {
          selectLanguage(inputEl, suggestionsEl, language);
        }
      }
    }

    if (event.key === "Escape") {
      closeSuggestions(suggestionsEl);
    }
  });
}

async function loadSettings() {
  const data = await chrome.storage.sync.get([
    "myLanguage",
    "otherLanguage",
    "speakerGender",
    "activeFloatingMode"
  ]);

  myLanguageEl.value = data.myLanguage || "Georgian";
  otherLanguageEl.value = data.otherLanguage || "English";
  speakerGenderEl.value = data.speakerGender || "neutral";
  myLanguageEl.dataset.languageCode = findLanguageByName(myLanguageEl.value)?.code || "";
  otherLanguageEl.dataset.languageCode = findLanguageByName(otherLanguageEl.value)?.code || "";

  const floatingMode = data.activeFloatingMode || "translate";

  if (floatingMode === "grammar") {
    grammarCheckbox.checked = true;
    toneCheckbox.checked = false;
    formalCheckbox.checked = false;
    naturalCheckbox.checked = false;
  } else {
    grammarCheckbox.checked = false;
  }

  updateToneUI();
}

function setStatus(text, isError = false) {
  statusEl.textContent = text;
  statusEl.style.color = isError ? "#c62828" : "#1a7f37";
}

function updateToneUI() {
  toneOptions.classList.toggle("hidden", !toneCheckbox.checked);

  if (!toneCheckbox.checked) {
    formalCheckbox.checked = false;
    naturalCheckbox.checked = false;
  }
}

async function setFloatingMode(mode) {
  await chrome.storage.sync.set({ activeFloatingMode: mode });
}

function clearToneUI() {
  toneCheckbox.checked = false;
  formalCheckbox.checked = false;
  naturalCheckbox.checked = false;
  updateToneUI();
}

toneCheckbox.addEventListener("change", async () => {
  if (toneCheckbox.checked) {
    grammarCheckbox.checked = false;
    await setFloatingMode("translate");
  } else {
    formalCheckbox.checked = false;
    naturalCheckbox.checked = false;
  }
  updateToneUI();
});

formalCheckbox.addEventListener("change", async () => {
  if (formalCheckbox.checked) {
    toneCheckbox.checked = true;
    naturalCheckbox.checked = false;
    grammarCheckbox.checked = false;
    await setFloatingMode("translate");
  }
  updateToneUI();
});

naturalCheckbox.addEventListener("change", async () => {
  if (naturalCheckbox.checked) {
    toneCheckbox.checked = true;
    formalCheckbox.checked = false;
    grammarCheckbox.checked = false;
    await setFloatingMode("translate");
  }
  updateToneUI();
});

grammarCheckbox.addEventListener("change", async () => {
  if (grammarCheckbox.checked) {
    clearToneUI();
    await setFloatingMode("grammar");
  } else {
    await setFloatingMode("translate");
  }
});

saveBtn.addEventListener("click", async () => {
  await chrome.storage.sync.set({
    myLanguage: myLanguageEl.value.trim(),
    otherLanguage: otherLanguageEl.value.trim(),
    speakerGender: speakerGenderEl.value
  });

  closeAllSuggestions();
  setStatus("Settings saved.");
  setTimeout(() => {
    statusEl.textContent = "";
  }, 1500);
});

function getMode() {
  if (formalCheckbox.checked) return "formal";
  if (naturalCheckbox.checked) return "natural";
  if (grammarCheckbox.checked) return "grammar";
  return null;
}

applyBtn.addEventListener("click", async () => {
  try {
    const mode = getMode();

    if (!mode) {
      setStatus("Choose Formal, Natural, or Fix Grammar.", true);
      return;
    }

    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    let selectedResponse;
    try {
      selectedResponse = await chrome.tabs.sendMessage(tab.id, {
        type: "GET_SELECTED_TEXT"
      });
    } catch (err) {
      setStatus("Reopen this page and try again.", true);
      return;
    }

    const selectedText = selectedResponse?.text?.trim() || "";

    if (!selectedText) {
      setStatus("Select text on the page first.", true);
      return;
    }

    setStatus("Processing...");

    const response = await fetch("https://fluentify-ai-backend-production.up.railway.app/transform", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        text: selectedText,
        mode,
        myLanguage: myLanguageEl.value.trim() || "Georgian",
        otherLanguage: otherLanguageEl.value.trim() || "English",
        speakerGender: speakerGenderEl.value || "neutral"
      })
    });

    const data = await response.json();

    if (data.error) {
      setStatus(data.error, true);
      return;
    }

    const newText = data.result || "";

    if (!newText) {
      setStatus("No result returned.", true);
      return;
    }

    let replaceResponse;
    try {
      replaceResponse = await chrome.tabs.sendMessage(tab.id, {
        type: "REPLACE_SELECTED_TEXT",
        newText
      });
    } catch (err) {
      await navigator.clipboard.writeText(newText);
      setStatus("Could not replace text. Copied to clipboard.");
      return;
    }

    if (replaceResponse?.success) {
      setStatus("Selected text updated.");
    } else {
      await navigator.clipboard.writeText(newText);
      setStatus("Could not replace text. Copied to clipboard.");
    }
  } catch (error) {
    console.error(error);
    setStatus("Action failed.", true);
  }
});

document.addEventListener("mousedown", (event) => {
  if (!event.target.closest(".autocomplete")) {
    closeAllSuggestions();
  }
});

setupLanguageAutocomplete(myLanguageEl, myLanguageSuggestionsEl);
setupLanguageAutocomplete(otherLanguageEl, otherLanguageSuggestionsEl);
loadSettings();
