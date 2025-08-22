const quotes = [
  { text: "The best way to predict the future is to create it.", category: "Motivation" },
  { text: "Success is not final, failure is not fatal: It is the courage to continue that counts.", category: "Inspiration" },
  { text: "Don’t watch the clock; do what it does. Keep going.", category: "Motivation" },
  { text: "Hardships often prepare ordinary people for an extraordinary destiny.", category: "Life" },
  { text: "Believe you can and you're halfway there.", category: "Confidence" }
];

const quoteDisplay = document.getElementById("quote");
const generateBtn = document.getElementById("generateBtn");
const addQuoteBtn = document.getElementById("addQuoteBtn");

function showRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteDisplay.textContent = quotes[randomIndex].text + " (" + quotes[randomIndex].category + ")";
}

// Display a random quote on button click
generateBtn.addEventListener("click", showRandomQuote);

// Add new quote dynamically
function addQuote() {
  const newQuoteText = document.getElementById("newQuoteText").value.trim();
  const newQuoteCategory = document.getElementById("newQuoteCategory").value.trim();

  if (newQuoteText && newQuoteCategory) {
    const newQuote = { text: newQuoteText, category: newQuoteCategory };
    quotes.push(newQuote); // Add to array
    alert("Quote added successfully!");
    
    // Clear input fields
    document.getElementById("newQuoteText").value = "";
    document.getElementById("newQuoteCategory").value = "";
  } else {
    alert("Please enter both a quote and a category.");
  }
}

// Attach addQuote function to button
addQuoteBtn.addEventListener("click", addQuote);
