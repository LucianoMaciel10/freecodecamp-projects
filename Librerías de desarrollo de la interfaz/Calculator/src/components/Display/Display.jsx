/* eslint-disable react/prop-types */
import '../Display/Display.css'

function Display({display}) {
	
	return (
		<div id='display' className="fw-semibold bg-black text-white mb-3 px-3 py-2 fs-1">
			{display}
		</div>
	)
}

export default Display