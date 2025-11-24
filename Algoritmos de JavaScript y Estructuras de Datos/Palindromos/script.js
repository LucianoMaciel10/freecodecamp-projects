const btn = document.getElementById('check-btn')
const input = document.getElementById('text-input')
const result = document.getElementById('result')
let text

const handleSubmit = () => {
  if (!input.value) {
    alert('Please input a value')
    return
  }

  text = input.value.trim()

  const invertText = text.replace(/[^a-zA-Z0-9]/g, "").toLowerCase().split("").reverse().join("");

  if (text.toLowerCase().replace(/[^a-zA-Z0-9]/g, "").replace(/\s+/g, "") === invertText) {
    result.innerText = `${text} is a palindrome`
  } else {
    result.innerText = `${text} is not a palindrome`
  }
  
  input.value = ''
}

btn.addEventListener('click', handleSubmit)

input.addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    handleSubmit()
  }
})
