let actionBtn = null;
let resultBox = null;
let lastSelectedText = "";
let lastEditableSelection = null;
let lastMouseX = 0;
let lastMouseY = 0;
let loadingStyle = null;

const EDITABLE_INPUT_TYPES = new Set([
  "",
  "text",
  "search",
  "email",
  "url",
  "tel",
  "password",
  "number"
]);

function hasExtensionContext() {
  return typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.id;
}

function setStylesImportant(el, styles) {
  for (const [key, value] of Object.entries(styles)) {
    el.style.setProperty(key, value, "important");
  }
}

function removeUI() {
  if (actionBtn) {
    actionBtn.remove();
    actionBtn = null;
  }

  if (resultBox) {
    resultBox.remove();
    resultBox = null;
  }
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function ensureLoadingStyle() {
  if (loadingStyle) return;

  loadingStyle = document.createElement("style");
  loadingStyle.textContent = `
    @keyframes fluentifySpin {
      to { transform: rotate(360deg); }
    }
  `;
  document.documentElement.appendChild(loadingStyle);
}

function positionFixedElement(el, x, y, options = {}) {
  const margin = options.margin ?? 8;
  const anchorHeight = options.anchorHeight ?? 0;
  const preferAbove = options.preferAbove ?? false;
  const rect = el.getBoundingClientRect();
  const width = rect.width || options.fallbackWidth || 300;
  const height = rect.height || options.fallbackHeight || 80;
  const maxX = Math.max(margin, window.innerWidth - width - margin);
  const maxY = Math.max(margin, window.innerHeight - height - margin);
  let nextX = clamp(x, margin, maxX);
  let nextY = y;

  if (preferAbove || nextY + height + margin > window.innerHeight) {
    nextY = y - height - anchorHeight - 10;
  }

  nextY = clamp(nextY, margin, maxY);
  el.style.setProperty("left", `${nextX}px`, "important");
  el.style.setProperty("top", `${nextY}px`, "important");
}

function showResult(x, y, text, anchorRect = null) {
  if (resultBox) resultBox.remove();

  resultBox = document.createElement("div");
  resultBox.textContent = text;

  setStylesImportant(resultBox, {
    position: "fixed",
    left: `${x}px`,
    top: `${y}px`,
    "z-index": "2147483647",
    "max-width": "300px",
    "max-height": "min(320px, calc(100vh - 16px))",
    overflow: "auto",
    width: "auto",
    display: "block",
    background: "rgba(255,255,255,0.96)",
    color: "#182033",
    border: "1px solid rgba(180,188,212,0.45)",
    "border-radius": "14px",
    padding: "12px 14px",
    "box-shadow": "0 18px 40px rgba(32,42,76,0.16)",
    "backdrop-filter": "blur(12px)",
    "-webkit-backdrop-filter": "blur(12px)",
    "white-space": "pre-wrap",
    "font-size": "14px",
    "line-height": "1.4",
    "font-family": "Inter, Arial, sans-serif",
    margin: "0",
    "min-width": "0"
  });

  document.documentElement.appendChild(resultBox);
  positionFixedElement(resultBox, x, y, {
    anchorHeight: anchorRect?.height || 0,
    preferAbove: Boolean(anchorRect && anchorRect.bottom + resultBox.offsetHeight + 12 > window.innerHeight),
    fallbackWidth: 300,
    fallbackHeight: 120
  });
}

function getDeepActiveElement(root = document) {
  let active = root.activeElement;

  while (active?.shadowRoot?.activeElement) {
    active = active.shadowRoot.activeElement;
  }

  return active;
}

function isEditableInput(el) {
  return (
    el &&
    (el.tagName === "TEXTAREA" ||
      (el.tagName === "INPUT" && EDITABLE_INPUT_TYPES.has((el.type || "").toLowerCase())))
  );
}

function getClosestEditableElement(node) {
  if (!node) return null;

  let el = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;

  while (el) {
    if (el.isContentEditable) return el;
    el = el.parentElement;
  }

  return null;
}

function getCurrentEditableSelection() {
  const active = getDeepActiveElement();

  if (isEditableInput(active)) {
    const start = active.selectionStart;
    const end = active.selectionEnd;

    if (typeof start === "number" && typeof end === "number" && end > start) {
      return {
        type: "input",
        element: active,
        start,
        end
      };
    }
  }

  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
    return null;
  }

  const range = selection.getRangeAt(0);
  const editableEl =
    getClosestEditableElement(selection.anchorNode) ||
    getClosestEditableElement(selection.focusNode) ||
    getClosestEditableElement(range.commonAncestorContainer);

  if (editableEl) {
    return {
      type: "contenteditable",
      element: editableEl,
      range: range.cloneRange()
    };
  }

  return null;
}

function saveEditableSelection() {
  lastEditableSelection = getCurrentEditableSelection();
}

function getSelectedText() {
  const editableSelection = getCurrentEditableSelection();

  if (editableSelection?.type === "input") {
    const { element, start, end } = editableSelection;
    return (element.value || "").slice(start, end).trim();
  }

  const selection = window.getSelection();
  return selection ? selection.toString().trim() : "";
}

function getSelectionAnchorRect(editableSelection, selection) {
  if (editableSelection?.type === "input") {
    return editableSelection.element.getBoundingClientRect();
  }

  if (selection && selection.rangeCount > 0) {
    const rect = selection.getRangeAt(0).getBoundingClientRect();

    if (rect && (rect.width > 0 || rect.height > 0)) {
      return rect;
    }
  }

  return null;
}

function replaceSelectedTextDirectly(newText) {
  const current = getCurrentEditableSelection();
  if (current) {
    lastEditableSelection = current;
  }

  if (!lastEditableSelection) return false;

  if (lastEditableSelection.type === "input") {
    const { element, start, end } = lastEditableSelection;

    if (!element) return false;

    element.focus();
    if (typeof element.setRangeText === "function") {
      element.setRangeText(newText, start, end, "end");
    } else {
      const oldValue = element.value ?? "";
      element.value = oldValue.slice(0, start) + newText + oldValue.slice(end);
      element.selectionStart = start + newText.length;
      element.selectionEnd = start + newText.length;
    }
    element.dispatchEvent(new Event("input", { bubbles: true }));
    element.dispatchEvent(new Event("change", { bubbles: true }));
    return true;
  }

  if (lastEditableSelection.type === "contenteditable") {
    const { element, range } = lastEditableSelection;
    if (!element || !range) return false;

    element.focus();

    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);

    let insertedWithEditor = false;

    try {
      insertedWithEditor = document.execCommand("insertText", false, newText);
    } catch {
      insertedWithEditor = false;
    }

    if (!insertedWithEditor) {
      const workingRange = selection.getRangeAt(0);
      workingRange.deleteContents();

      const textNode = document.createTextNode(newText);
      workingRange.insertNode(textNode);

      const newRange = document.createRange();
      newRange.setStartAfter(textNode);
      newRange.collapse(true);

      selection.removeAllRanges();
      selection.addRange(newRange);

      element.dispatchEvent(new Event("input", { bubbles: true }));
    }

    element.dispatchEvent(new Event("change", { bubbles: true }));

    return true;
  }

  return false;
}

function setButtonLoading(isLoading, label) {
  if (!actionBtn) return;

  actionBtn.disabled = isLoading;

  if (!isLoading) {
    actionBtn.textContent = label;
    actionBtn.style.setProperty("cursor", "pointer", "important");
    actionBtn.style.setProperty("opacity", "1", "important");
    return;
  }

  ensureLoadingStyle();
  actionBtn.textContent = "";

  const spinner = document.createElement("span");
  setStylesImportant(spinner, {
    width: "13px",
    height: "13px",
    display: "inline-block",
    "border-radius": "50%",
    border: "2px solid rgba(255,255,255,0.45)",
    "border-top-color": "#ffffff",
    animation: "fluentifySpin 700ms linear infinite",
    "vertical-align": "-2px",
    "margin-right": "7px"
  });

  const text = document.createElement("span");
  text.textContent = "Thinking";

  actionBtn.append(spinner, text);
  actionBtn.style.setProperty("cursor", "wait", "important");
  actionBtn.style.setProperty("opacity", "0.94", "important");
}

async function getFloatingMode() {
  if (!hasExtensionContext()) return "translate";

  try {
    const data = await chrome.storage.sync.get(["activeFloatingMode"]);
    return data.activeFloatingMode || "translate";
  } catch {
    return "translate";
  }
}

function showActionButton(x, y, selectedText, label) {
  if (actionBtn) actionBtn.remove();

  actionBtn = document.createElement("button");
  actionBtn.textContent = label;
  actionBtn.type = "button";

  setStylesImportant(actionBtn, {
    position: "fixed",
    left: `${x}px`,
    top: `${y}px`,
    "z-index": "2147483647",
    background: "linear-gradient(135deg, #5b7cff, #7c4dff)",
    color: "#ffffff",
    border: "none",
    "border-radius": "12px",
    padding: "7px 13px",
    cursor: "pointer",
    "box-shadow": "0 10px 22px rgba(92,105,255,0.28)",
    "font-size": "13px",
    "font-family": "Inter, Arial, sans-serif",
    "font-weight": "700",
    width: "auto",
    "min-width": "auto",
    "max-width": "none",
    display: "inline-block",
    "white-space": "nowrap",
    margin: "0",
    "line-height": "1.2",
    "text-transform": "none",
    transition: "transform 180ms ease, box-shadow 180ms ease, filter 180ms ease"
  });

  actionBtn.addEventListener("mouseenter", () => {
    actionBtn.style.setProperty("transform", "translateY(-2px)", "important");
    actionBtn.style.setProperty("box-shadow", "0 14px 28px rgba(92,105,255,0.34)", "important");
    actionBtn.style.setProperty("filter", "saturate(1.05)", "important");
  });

  actionBtn.addEventListener("mouseleave", () => {
    actionBtn.style.setProperty("transform", "translateY(0)", "important");
    actionBtn.style.setProperty("box-shadow", "0 10px 22px rgba(92,105,255,0.28)", "important");
    actionBtn.style.setProperty("filter", "none", "important");
  });

  actionBtn.addEventListener("mousedown", (e) => {
    e.preventDefault();
    actionBtn.style.setProperty("transform", "scale(0.985)", "important");
  });

  actionBtn.addEventListener("mouseup", () => {
    actionBtn.style.setProperty("transform", "translateY(-2px)", "important");
  });

  actionBtn.addEventListener("click", async (e) => {
    e.stopPropagation();
    e.preventDefault();

    try {
      if (!hasExtensionContext()) {
        showResult(x, y + 40, "Extension reloaded. Reopen this tab.");
        return;
      }

      if (selectedText.length > 1500) {
        showResult(x, y + 40, "Selected text is too long. Please select a shorter section.");
        return;
      }

      const settings = await chrome.storage.sync.get([
        "myLanguage",
        "otherLanguage",
        "speakerGender",
        "activeFloatingMode"
      ]);

      const mode = settings.activeFloatingMode === "grammar" ? "grammar" : "translate";
      const buttonLabel = mode === "grammar" ? "Fix Grammar" : "Translate";

      setButtonLoading(true, buttonLabel);

      const response = await fetch("https://fluentify-ai-backend-production.up.railway.app/transform", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          text: selectedText,
          mode,
          myLanguage: settings.myLanguage || "Georgian",
          otherLanguage: settings.otherLanguage || "English",
          speakerGender: settings.speakerGender || "neutral"
        })
      });

      const data = await response.json();

      if (data.error) {
        showResult(x, y + 40, data.error);
        setButtonLoading(false, buttonLabel);
        return;
      }

      const outputText = data.result || "";

      if (!outputText) {
        showResult(x, y + 40, "No result returned.");
        setButtonLoading(false, buttonLabel);
        return;
      }

      const replaced = replaceSelectedTextDirectly(outputText);

      if (replaced) {
        removeUI();
      } else {
        showResult(x, y + 40, outputText);
        setButtonLoading(false, buttonLabel);
      }
    } catch (err) {
      console.error(err);
      showResult(x, y + 40, "Action failed.");
      setButtonLoading(false, label);
    }
  });

  document.documentElement.appendChild(actionBtn);
  positionFixedElement(actionBtn, x, y, {
    fallbackWidth: 120,
    fallbackHeight: 34
  });
}

document.addEventListener("mousemove", (e) => {
  lastMouseX = e.clientX;
  lastMouseY = e.clientY;
});

function scheduleSelectionUI(e = null) {
  const clickedAction = e?.target && actionBtn && actionBtn.contains(e.target);
  const clickedResult = e?.target && resultBox && resultBox.contains(e.target);

  if (clickedAction || clickedResult) {
    return;
  }

  if (typeof e?.clientX === "number" && typeof e?.clientY === "number") {
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
  }

  setTimeout(async () => {
    const editableSelection = getCurrentEditableSelection();
    const selection = window.getSelection();
    const text = getSelectedText();

    if (!text) {
      removeUI();
      return;
    }

    lastSelectedText = text;
    lastEditableSelection = editableSelection;

    let x = lastMouseX + 10;
    let y = lastMouseY + 10;
    const rect = getSelectionAnchorRect(editableSelection, selection);

    if (rect) {
      x = rect.right + 8;
      y = rect.bottom + 8;
    }

    x = clamp(x, 8, window.innerWidth - 150);
    y = clamp(y, 8, window.innerHeight - 60);

    const floatingMode = await getFloatingMode();
    const label = floatingMode === "grammar" ? "Fix Grammar" : "Translate";

    showActionButton(x, y, text, label);
  }, 10);
}

document.addEventListener("mouseup", scheduleSelectionUI);

document.addEventListener("select", (e) => {
  if (isEditableInput(e.target)) {
    scheduleSelectionUI(e);
  }
}, true);

document.addEventListener("keyup", (e) => {
  if (isEditableInput(e.target) && (e.shiftKey || e.key === "ArrowLeft" || e.key === "ArrowRight")) {
    scheduleSelectionUI(e);
  }
});

document.addEventListener("mousedown", (e) => {
  const clickedAction = actionBtn && actionBtn.contains(e.target);
  const clickedResult = resultBox && resultBox.contains(e.target);

  if (!clickedAction && !clickedResult) {
    removeUI();
  }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!hasExtensionContext()) {
    sendResponse({ success: false, text: "" });
    return true;
  }

  if (message.type === "GET_SELECTED_TEXT") {
    sendResponse({ text: lastSelectedText || "" });
    return true;
  }

  if (message.type === "REPLACE_SELECTED_TEXT") {
    const success = replaceSelectedTextDirectly(message.newText);
    sendResponse({ success });
    return true;
  }
});
