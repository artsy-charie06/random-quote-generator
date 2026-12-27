const quotes = [
  {

    text: "It always seems impossible till it's done.",
    author: "Nelson Mandela"

  },
  {

    text: "Great things are done by a series of small things brought together.",
    author: "Vincent Van Gogh"

  },
  {

    text: "The secret to getting ahead is getting started.",
    author: "Mark Twain"

  },

];

const quoteLine = document.getElementById('quote-line');
  console.log(quoteLine);

const quoteFrom = document.getElementById('quote-from');
  console.log(quoteFrom);

const newQuoteBtn = document.getElementById('newQuote-btn');
  console.log(newQuoteBtn);

function generateRandomQuote() {

  const randomIndex = Math.floor(Math.random() * quotes.length);

  const selectedQuote = quotes[randomIndex];
  
  quoteLine.textContent = `"${selectedQuote.text}"`;
  quoteFrom.textContent = selectedQuote.author;

}

newQuoteBtn.addEventListener("click", generateRandomQuote);