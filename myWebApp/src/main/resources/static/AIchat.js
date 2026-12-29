
const aiToggle = document.getElementById("ai-toggle");
const aiChat = document.getElementById("ai-chat");
const closeChat = document.getElementById("close-chat");

const aiForm = document.getElementById("ai-form");
const aiQuery = document.getElementById("ai-query");
const chatMessages = document.getElementById("chat-messages");

aiToggle.addEventListener("click", () => {
    aiChat.classList.toggle("active");
});

closeChat.addEventListener("click", () => {
    aiChat.classList.remove("active");
});

// Adding messages to the chat window
function addMessage(message, sender) {
    const div = document.createElement("div");

    div.classList.add(
        sender === "user" ? "user-message" : "bot-message"
    );

    div.textContent = message;

    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Sending the query and displaying AI response
aiForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const question = aiQuery.value.trim();

    if (!question) return;

    aiQuery.value = "";

    addMessage(question, "user");

    try{
        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: question
            })
        });

        if (response.ok) {
            const answer = await response.text();

            addMessage(answer, "bot");
        } else {
            const error = await response.text();
            addMessage("Error: " + error, "bot");
        }
    }
    catch (error) {
        console.error("Chat error:", error);
        addMessage("Unable to connect to the AI assistant.", "bot");
    }
});
