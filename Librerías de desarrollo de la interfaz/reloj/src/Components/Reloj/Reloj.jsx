/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useRef, useState } from 'react'
import Controls from '../Controls/Controls'
import Length from '../Length/Length'
import '../Reloj/Reloj.css'
import Session from '../Session/Session'
import myVideo from '../../assets/videos/alarma.mp4';

function Reloj() {
	const audioRef = useRef(null);
	const [isPaused, setIsPaused] = useState(true)
	const [breakValue, setBreakValue] = useState(5)
	const [sessionValue, setSessionValue] = useState(25)
	const [seconds, setSeconds] = useState(0)
	const [changeValue, setChangeValue] = useState(false)
	const [finished, setFinished] = useState(false)
	const [prevSessionValue, setPrevSessionValue] = useState()

	useEffect(() => {
		if (!isPaused) {
			const interval = setInterval(() => {
				if (seconds === 0 && sessionValue > 0) {
					setSeconds(59)
					setSessionValue((prevSession) => prevSession - 1)
				} else {
					if (seconds > 0) {
						setSeconds((prevSeconds) => prevSeconds - 1)
					} else {
						if (sessionValue === 0) {
							if (!finished) {
								audioRef.current.play()
								setFinished(true)
								setSessionValue(breakValue)
							} else {
								setFinished(false)
								setSessionValue(prevSessionValue)
							}
						}
					}
				}
			}, 1000);
			return () => clearInterval(interval);
		}
	}, [isPaused, seconds, sessionValue]);
	
	
	return (
		<div className='bg-light border p-3 rounded-4 d-flex flex-column'>
			<div className='d-flex px-2 gap-5'>
				<Length setPrevSessionValue={setPrevSessionValue} setChangeValue={setChangeValue} changeValue={changeValue} setSeconds={setSeconds} isPaused={isPaused} name={'break'} value={breakValue} setValue={setBreakValue} />
				<Length setPrevSessionValue={setPrevSessionValue} setChangeValue={setChangeValue} changeValue={changeValue} setSeconds={setSeconds} isPaused={isPaused} name={'session'} value={sessionValue} setValue={setSessionValue}  />
			</div>
			<Session finished={finished} sessionValue={sessionValue} seconds={seconds} />
			<Controls audio={audioRef} setFinished={setFinished} setChangeValue={setChangeValue} setSeconds={setSeconds} setSessionValue={setSessionValue} setBreakValue={setBreakValue} setIsPaused={setIsPaused} isPaused={isPaused} />
			<audio id='beep' ref={audioRef} src={myVideo}></audio>
		</div>
	)
}

export default Reloj