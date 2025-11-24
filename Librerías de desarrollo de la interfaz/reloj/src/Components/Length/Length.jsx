/* eslint-disable react/prop-types */
import { FaCircleDown, FaCircleUp } from "react-icons/fa6";
import '../Length/Length.css'
import { useEffect, useState } from "react";

function Length({ setPrevSessionValue, setChangeValue, changeValue, setSeconds, isPaused, name, value, setValue}) {
  const [staticValue, setStaticValue] = useState(value)

  useEffect(() => {
    if(name === 'session') {
      if (changeValue) {
        setStaticValue(25)
      }
      setChangeValue(false)
    } 
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[changeValue])

  const incrementValue = () => {
    if (isPaused) {
      setSeconds(0)
      if(name === 'session') {
        setPrevSessionValue(staticValue)
      }
      setStaticValue((value) => {
        if (value === 60) {
          return value
        } 
        return value + 1
      })
      setValue((value) => {
        if (value === 60) {
          return value
        } 
        return name === 'session' ? staticValue + 1 : value + 1
      })
    } 
  }

  const decrementValue = () => {
    if (isPaused) {
      setSeconds(0)
      if(name === 'session') {
        setPrevSessionValue(staticValue)
      }
      setPrevSessionValue(staticValue)
      setStaticValue((value) => {
        if (value === 1) {
          return value
        } 
        return value - 1
      })
      setValue((value) => {
        if (value === 1) {
          return value
        } 
        return name === 'session' ? staticValue - 1 : value - 1
      })
    }
  }

  return (
    <div className="text-center fs-5">
      <span id={`${name}-label`} className="text-capitalize">{name} Length</span>
      <div className="d-flex justify-content-between align-items-center">
        <button id={`${name}-increment`} className="btn" onClick={incrementValue}>
          <FaCircleUp color="green" size={30} />
        </button>
        <span id={`${name}-length`}>{ name === 'session' ? staticValue : value }</span>
        <button id={`${name}-decrement`} className="btn" onClick={decrementValue}>
          <FaCircleDown color="red" size={30} />
        </button>
      </div>
    </div>
  )
}

export default Length