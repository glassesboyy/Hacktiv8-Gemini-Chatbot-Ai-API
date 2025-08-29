const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

let thinkingMessage = null;

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  setFormDisabled(true);

  appendMessage("user", userMessage);

  input.value = "";

  thinkingMessage = appendMessage("bot", "Thinking...");

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: [
          {
            role: "user",
            content: userMessage,
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    let aiResponse = "";
    if (data.result) {
      if (typeof data.result === "string") {
        aiResponse = data.result;
      } else if (data.result.text) {
        aiResponse = data.result.text;
      } else {
        aiResponse = "Sorry, no response received.";
      }
    } else {
      aiResponse = "Sorry, no response received.";
    }

    if (aiResponse && aiResponse.trim()) {
      updateMessage(thinkingMessage, aiResponse, true);
    } else {
      updateMessage(thinkingMessage, "Sorry, no response received.", false);
    }
  } catch (error) {
    console.error("Error sending message:", error);

    if (error.name === "TypeError" && error.message.includes("fetch")) {
      updateMessage(
        thinkingMessage,
        "Failed to connect to server. Please check your connection.",
        false
      );
    } else {
      updateMessage(
        thinkingMessage,
        "Failed to get response from server.",
        false
      );
    }
  } finally {
    setFormDisabled(false);
    thinkingMessage = null;

    input.focus();
  }
});

function appendMessage(sender, text, isHtml = false) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);

  if (isHtml && sender === "bot") {
    msg.innerHTML = parseResponseToHtml(text);
  } else {
    msg.textContent = text;
  }

  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;

  return msg;
}

function updateMessage(messageElement, newText, isHtml = false) {
  if (messageElement) {
    if (isHtml && messageElement.classList.contains("bot")) {
      messageElement.innerHTML = parseResponseToHtml(newText);
    } else {
      messageElement.textContent = newText;
    }
    chatBox.scrollTop = chatBox.scrollHeight;
  }
}

function parseResponseToHtml(text) {
  let html = text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/^\d+\.\s+(.+)$/gm, "<li>$1</li>")
    .replace(/^\*\s+(.+)$/gm, "<li>$1</li>")
    .replace(/\n/g, "<br>");

  html = html.replace(
    /(<li>.*?<\/li>(?:<br><li>.*?<\/li>)*)/g,
    function (match) {
      if (text.match(/^\d+\.\s+/m)) {
        return "<ol>" + match.replace(/<br>/g, "") + "</ol>";
      } else {
        return "<ul>" + match.replace(/<br>/g, "") + "</ul>";
      }
    }
  );

  html = html
    .replace(/<br><ol>/g, "<ol>")
    .replace(/<\/ol><br>/g, "</ol>")
    .replace(/<br><ul>/g, "<ul>")
    .replace(/<\/ul><br>/g, "</ul>");

  return html;
}

function setFormDisabled(disabled) {
  const submitButton = form.querySelector('button[type="submit"]');
  input.disabled = disabled;
  submitButton.disabled = disabled;

  if (disabled) {
    submitButton.textContent = "Sending...";
  } else {
    submitButton.textContent = "Send";
  }
}
