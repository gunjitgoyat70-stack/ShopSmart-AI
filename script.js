async function askQuestion() {

    const question = document.getElementById("question").value;
    const answerBox = document.getElementById("answer");

    if (question.trim() === "") {
        answerBox.innerText = "Please tell me what you are looking for 😊";
        return;
    }

    answerBox.innerText = "🤖 AI is finding the best recommendation for you...";

    try {

        const response = await fetch("/ask", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                question: question
            })
        });

        const data = await response.json();

        answerBox.innerText = "✨ " + data.answer;

    } catch (error) {

        answerBox.innerText =
            "Something went wrong. Please try again.";

    }
}


function setQuestion(text) {

    document.getElementById("question").value = text;

    document.getElementById("question").focus();
}


function scrollToAssistant() {

    document.getElementById("assistant").scrollIntoView({
        behavior: "smooth"
    });
}


function addWishlist(button) {

    button.innerText = "♥";
    button.style.color = "#e6396b";

}