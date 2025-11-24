/* eslint-disable react/prop-types */
import Touchpad from "../Touchpad/Touchpad";

function Touchpads({sounds, setSoundName}) {
  return (
    <div className="row g-3 text-white">
      {
        Object.entries(sounds).map(([key, soundPath]) => {
          return <Touchpad setSoundName={setSoundName} sound={soundPath} key={key} value={key} />
        })
      }
    </div>
  );
}

export default Touchpads;
