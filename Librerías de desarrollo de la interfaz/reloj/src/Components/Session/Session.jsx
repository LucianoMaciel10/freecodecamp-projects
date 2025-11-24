/* eslint-disable react/prop-types */
import '../Session/Session.css'

function Session({sessionValue, seconds, finished}) {
  return (
    <div className={`session rounded-5 p-2 text-center mt-3 d-flex flex-column ${finished && 'bg-primary text-white'}`}>
      <span id='timer-label' className="fs-1 " >{finished ? 'Break' : 'Session'}</span>
      <span id='time-left' className='time'>{String(sessionValue).padStart(2, "0")}:{String(seconds).padStart(2, "0")}</span>
    </div>
  )
}

export default Session