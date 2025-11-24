/* eslint-disable react/prop-types */
import { CiPlay1 } from "react-icons/ci";
import { CiPause1 } from "react-icons/ci";
import { MdOutlineRestartAlt } from "react-icons/md";

function Controls({ audio, setFinished, setChangeValue, setSeconds, isPaused, setIsPaused, setSessionValue, setBreakValue }) {

  const handleReset = () => {
    setSessionValue(25)
    setBreakValue(5)
    setSeconds(0)
    setIsPaused(true)
    setChangeValue(true)
    setFinished(false)
    audio.current.currentTime = 0
    audio.current.pause()
  }
  
  return (
    <div className="d-flex justify-content-center gap-4 mt-3">
      <button className="btn invisible"> {/*para ocupar espacio*/}
        <CiPause1 size={30} />
      </button>
      {isPaused ? (
        <button id="start_stop" className="btn" onClick={() => setIsPaused(false)}>
          <CiPlay1 size={30} />
        </button>
      ) : (
        <button id="start_stop" className="btn" onClick={() => setIsPaused(true)}>
          <CiPause1 size={30} />
        </button>
      )}
      <button id="reset" className="btn" onClick={handleReset} >
        <MdOutlineRestartAlt size={30} />
      </button>
    </div>
  );
}

export default Controls;
