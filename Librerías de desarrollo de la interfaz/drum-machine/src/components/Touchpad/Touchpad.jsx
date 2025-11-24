/* eslint-disable react/prop-types */
import { useEffect, useRef } from 'react';
import '../Touchpad/Touchpad.css';

function Touchpad({ value, sound, setSoundName }) {
  const audioRef = useRef(null);

  const playSound = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0; 
      audioRef.current.play(); 
    }
  };

  const calculateName = () => {
    switch (value) {
      case 'Q':
        return 'Cev_H2'
      case 'W':
        return 'Dsc_Oh'
      case 'E':
        return 'Heater1'
      case 'A':
        return 'Heater2'
      case 'S':
        return 'Heater3'
      case 'D':
        return 'Heater4'
      case 'Z':
        return 'Heater6'
      case 'X':
        return 'Kick'
      case 'C':
        return 'RP4kick'
    }
  }

  const onClickPad = () => {
    playSound()
    setSoundName(calculateName())
  }

  const handleKeyPress = (event) => {
    if (event.key.toUpperCase() === value) {
      playSound()
      setSoundName(calculateName())
    }
  }
  
  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress)

    return () => document.removeEventListener('keydown', handleKeyPress)
  },[])
  
  return (
    <div className="col-4">
      <div
        className="drum-pad rounded border d-flex justify-content-center align-items-center"
        onClick={onClickPad}
        id={sound}
      >
        {value}
        <audio className='clip' id={value} ref={audioRef} src={sound}></audio>
      </div>
    </div>
  );
}

export default Touchpad;
