import Touchpads from "../Touchpads/Touchpads"
import '../Tablero/Tablero.css'
import Cev_H2 from '../../assets/audio/Cev_H2.mp3'
import Dsc_Oh from '../../assets/audio/Dsc_Oh.mp3'
import Heater1 from '../../assets/audio/Heater-1.mp3'
import Heater2 from '../../assets/audio/Heater-2.mp3'
import Heater3 from '../../assets/audio/Heater-3.mp3'
import Heater4 from '../../assets/audio/Heater-4_1.mp3'
import Heater6 from '../../assets/audio/Heater-6.mp3'
import Kick from '../../assets/audio/Kick_n_Hat.mp3'
import RP4kick from '../../assets/audio/RP4_KICK_1.mp3'
import { useState } from "react"

const sounds = {
  Q: Cev_H2,
  W: Dsc_Oh,
  E: Heater1,
  A: Heater2,
  S: Heater3,
  D: Heater4,
  Z: Heater6,
  X: Kick,
  C: RP4kick,
};

function Tablero() {
	const [soundName, setSoundName] = useState('')

	return (
		<div id="drum-machine" className="border rounded p-4 d-flex flex-column align-items-center"> 
			<div id="display" className="mb-4 text-white fw-semibold d-flex justify-content-center align-items-center py-3 rounded w-50">
				{soundName}
			</div>
			<Touchpads setSoundName={setSoundName} sounds={sounds} />
		</div>
	)
}

export default Tablero