const input = document.getElementById('user-input')
const checkBtn = document.getElementById('check-btn')
const clearBtn = document.getElementById('clear-btn')
const resultDiv = document.getElementById('results-div')

const phoneRegex = /^1?\s?(\(\d{3}\)|\d{3})[-\s]?\d{3}[-\s]?\d{4}$/;

function handleCheck() {
  if (!input.value) {
    alert('Please provide a phone number')
    return
  }

  let result = ''
  const phoneNumber = input.value.trim();

  if (phoneRegex.test(phoneNumber)) {
    result = `Valid US number: ${input.value}`
  } else {
    result = `Invalid US number: ${input.value}`
  }
  
  const newDivResult = document.createElement('div')

  newDivResult.classList.add('result')

  newDivResult.innerText = result

  resultDiv.appendChild(newDivResult)

  input.value = ''
}

function handleClear() {
  resultDiv.replaceChildren()
}

checkBtn.addEventListener('click', handleCheck)

input.addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    handleSumbmit()
  } 
})

clearBtn.addEventListener('click', handleClear)