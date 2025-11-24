import { useState } from 'react';
import '../src/App.css'
import Editor from './components/Editor/Editor'
import Previewer from './components/Previewer/Previewer'

function App() {
  const [markdown, setMarkdown] = useState(`# Este es un encabezado H1

## Este es un subencabezado H2

[Este es un enlace](https://www.ejemplo.com)

Este es un texto con **negrita** y código en línea \`console.log('Hola mundo')\`.

### Bloque de código:
\`\`\`javascript
const saludo = 'Hola Mundo';
console.log(saludo);
\`\`\`

- Elemento de lista:
  - Elemento 1
  - Elemento 2

> Este es un bloque de cita.

![Imagen de ejemplo](https://imgs.search.brave.com/5L7KbO2ZXf9XplonaQq63yLijpChxMUVbTlkDRudkr4/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly93d3cu/aHVic3BvdC5jb20v/aHViZnMvbWVkaWEv/aW1hZ2VuaHRtbGVq/ZW1wbG8ucG5n)
`);

	const handleKeyDown = (event) => {
		if (event.key === "Enter") {
			event.preventDefault()
			const textarea = event.target;
			const start = textarea.selectionStart;
			const end = textarea.selectionEnd;
			const before = markdown.substring(0, start);
			const after = markdown.substring(end);
			const updatedText = before + "\n" + after;
			setMarkdown(updatedText);
			setTimeout(() => {
				textarea.selectionStart = textarea.selectionEnd = start + 1;
			}, 0);
		}
	};

  return (
    <div className='gap-lg-5 vh-100 flex-column flex-lg-row d-flex justify-content-center align-items-center'>
      <Editor handleKeyDown={handleKeyDown} markdown={markdown} setMarkdown={setMarkdown} />
      <Previewer markdown={markdown} />
    </div>
  )
}

export default App
