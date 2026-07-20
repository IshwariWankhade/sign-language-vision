const quotes = [
  {
    id: 1,
    quote: "Sign language is equal to spoken language in structure, complexity, and capability to communicate any idea.",
    author: "Oliver Sacks"
  },
  {
    id: 2,
    quote: "Hands are the heart's voice. When you speak with your hands, you reveal the soul of communication.",
    author: "Helen Keller"
  },
  {
    id: 3,
    quote: "In sign language, silence is not the absence of sound, but the presence of meaning.",
    author: "I. King Jordan"
  },
  {
    id: 4,
    quote: "Accessibility is not a feature to be added; it is a fundamental human right to be respected.",
    author: "Haben Girma"
  },
  {
    id: 5,
    quote: "The visual nature of sign language creates a dance of meaning where words become visible art.",
    author: "Marlee Matlin"
  },
  {
    id: 6,
    quote: "Learning to sign isn't just about moving your hands—it's about opening your eyes to a whole new culture.",
    author: "Nyle DiMarco"
  },
  {
    id: 7,
    quote: "Communication works for those who work at it, regardless of the medium.",
    author: "John Powell"
  },
  {
    id: 8,
    quote: "When we bridge the gap between sight and sound, we create a world where everyone belongs.",
    author: "Laurent Clerc"
  },
];

const randomQuote = Math.floor(Math.random() * quotes.length);

export const quote = quotes[randomQuote];