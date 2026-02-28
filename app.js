console.log("Hello, World!");
document.getElementById('downloadResume').addEventListener('click', function() {
    alert("Your resume is downloaded successfully!");
});

const name = "Hayden";
let hasDownloadedResume = false;

function showGreeting(Hayden) {
    return "Hello, my name is " + name + "! Welcome to my portfolio!";

    const greetingMessage = showGreeting(Hayden);
    document.getElementById("greetingSection").textContent = greetingMessage;
}

function daysUntilDeadline(dateString) {
    const today = new Date();
    const dueDate = new Date(dateString);

    const diffInMs = dueDate - today;
    const diffInDays = Math.ceil(diffInMs / (1000 * 60 * 60 * 24));

    return diffInDays;
}

const deadlineText = document.getElementById("projectDeadline").textContent;
const remaining = daysUntilDeadline(deadlineText);

document.getElementById("daysLeft").textContent = remaining;
console.log("Days until deadline:", remaining);