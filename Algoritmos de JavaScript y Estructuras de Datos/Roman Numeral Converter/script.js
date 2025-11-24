const input = document.getElementById('number')
const result = document.getElementById('output')
const btn = document.getElementById('convert-btn')

function convertToRomanNumber(number) {
  let convertN = number.split('')
  let returnN = ''

  while(convertN.length !== 0) {
    const numberAct = convertN[0]
    
    if (convertN.length === 1) {
      switch (parseInt(numberAct)) {
        case 1:
          returnN = returnN + 'I'
          break
        case 2:
          returnN = returnN + 'II'
          break
        case 3:
          returnN = returnN + 'III'
          break
        case 4:
          returnN = returnN + 'IV'
        case 5:
          returnN = returnN + 'V'
          break
        case 6:
          returnN = returnN + 'VI'
          break
        case 7:
          returnN = returnN + 'VII'
          break
        case 8:
          returnN = returnN + 'VIII'
          break
        case 9:
          returnN = returnN + 'IX'
          break
      }
    } else {
      if (convertN.length === 2) {
        switch (parseInt(numberAct)) {
          case 1:
            returnN = returnN + 'X'
            break
          case 2:
            returnN = returnN + 'XX'
            break
          case 3:
            returnN = returnN + 'XXX'
            break
          case 4:
            returnN = returnN + 'XL'
            break
          case 5:
            returnN = returnN + 'L'
            break
          case 6:
            returnN = returnN + 'LX'
            break
          case 7:
            returnN = returnN + 'LXX'
            break
          case 8:
            returnN = returnN + 'LXXX'
            break
          case 9:
            returnN = returnN + 'XC'
            break
        }
      } else {
        if (convertN.length === 3) {
          switch (parseInt(numberAct)) {
            case 1:
              returnN = returnN + 'C'
              break
            case 2:
              returnN = returnN + 'CC'
              break
            case 3:
              returnN = returnN + 'CCC'
              break
            case 4:
              returnN = returnN + 'CD'
              break
            case 5:
              returnN = returnN + 'D'
              break
            case 6:
              returnN = returnN + 'DC'
              break
            case 7:
              returnN = returnN + 'DCC'
              break
            case 8:
              returnN = returnN + 'DCCC'
              break
            case 9:
              returnN = returnN + 'CM'
              break
          }
        } else {
          if (convertN.length === 4) {
            switch (parseInt(numberAct)) {
              case 1:
                returnN = returnN + 'M'
                break
              case 2:
                returnN = returnN + 'MM'
                break
              case 3:
                returnN = returnN + 'MMM'
                break
            }
          }
        }
      }
    }
    convertN.shift()
  }
  return returnN
}

const handleSubmit = () => {
  if (!input.value) {
    result.classList.add('error')
    result.innerText = 'Please enter a valid number'
    return
  } else {
    if (input.value < 0) {
      result.classList.add('error')
      result.innerText = 'Please enter a number greater than or equal to 1'
      return
    } else {
      if (input.value > 3999) {
        result.classList.add('error')
        result.innerText = 'Please enter a number less than or equal to 3999'
        return
      }
    }
  }
  result.classList.remove('error')
  result.classList.add('visible')
  result.innerText = convertToRomanNumber(input.value)
}

btn.addEventListener('click', handleSubmit)

input.addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    handleSubmit()
  }
})