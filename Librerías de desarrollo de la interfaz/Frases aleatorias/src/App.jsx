import { useEffect, useState } from 'react';
import './App.css';
import { FaSquareXTwitter } from "react-icons/fa6";

const quotes = [
  { quote: "El único modo de hacer un gran trabajo es amar lo que haces.", author: "Steve Jobs" },
  { quote: "La vida es lo que pasa mientras estás ocupado haciendo otros planes.", author: "John Lennon" },
  { quote: "El éxito es la habilidad de ir de fracaso en fracaso sin perder el entusiasmo.", author: "Winston Churchill" },
  { quote: "La mente es todo. Lo que piensas, te conviertes.", author: "Buddha" },
  { quote: "El futuro pertenece a aquellos que creen en la belleza de sus sueños.", author: "Eleanor Roosevelt" },
  { quote: "En tres palabras puedo resumir todo lo que he aprendido sobre la vida: sigue adelante.", author: "Robert Frost" },
  { quote: "Hazlo o no lo hagas, pero no lo intentes.", author: "Yoda" },
  { quote: "La vida es corta, y la gente que te importa también lo es. Hazlo por ellos.", author: "Terry Pratchett" },
  { quote: "Lo que no te mata te hace más fuerte.", author: "Friedrich Nietzsche" },
  { quote: "El único modo de hacer un gran trabajo es amar lo que haces.", author: "Steve Jobs" }
];

function App() {
  const [phrase, setPhrase] = useState('');
  const [author, setAuthor] = useState('');
  const [index, setIndex] = useState(Math.floor(Math.random() * quotes.length))

  const generateRandomQuote = () => {
    setPhrase(quotes[index].quote);
    setAuthor(quotes[index].author);
    let randomIndex = Math.floor(Math.random() * quotes.length);
    while (randomIndex === index) {
      randomIndex = Math.floor(Math.random() * quotes.length);
    }
    setIndex(randomIndex)
  };
  
  useEffect(function() {
    generateRandomQuote()
  },[])

  return (
    <>
      <div className='bg-light rounded p-3' id='quote-box'>
        <p id='text' className='m-0 text-center fs-4 p-2'>{phrase}</p>
        <div id='author' className='text-end mb-2'>- {author}</div>
        <div className='d-flex justify-content-between align-items-center'>
          <div className='p-3'></div>
          <button onClick={generateRandomQuote} id='new-quote' className='btn bg-black fw-semibold text-white'>New quote</button>
          <a href="twitter.com/intent/tweet" target="_blank" id='tweet-quote'>
            <FaSquareXTwitter color='black' size={30} />
          </a>
        </div>
      </div>
    </>
  );
}

export default App;
