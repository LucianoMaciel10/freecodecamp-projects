import { useState } from 'react';
import '../Calculadora/Calculadora.css'
import Keyboard from '../Keyboard/Keyboard'
import Display from '../Display/Display';

function Calculadora() {
	const [display, setDisplay] = useState('0')

	return (
		<div className='calculator p-3'>
			<Display display={display} />
			<Keyboard setDisplay={setDisplay} display={display} />
		</div>
	)
}

export default Calculadora