const textInput = document.getElementById("text-input");
const checkBtn = document.getElementById("check-btn");
const result = document.getElementById("result");

checkBtn.addEventListener("click", () => {
  const inputVal = textInput.value;

  // Check if input is empty
  if (inputVal === "") {
    alert("Please input a value");
    return;
  }

  // Remove non-alphanumeric characters and convert to lower case
  // regex: /[^A-Za-z0-9]/g matches anything that is NOT a letter or number
  const cleanInput = inputVal.replace(/[^A-Za-z0-9]/g, "").toLowerCase();

  // Reverse the cleaned string
  const reversedInput = cleanInput.split("").reverse().join("");

  // Check if palindrome
  if (cleanInput === reversedInput) {
    result.innerText = `${inputVal} is a palindrome`;
  } else {
    result.innerText = `${inputVal} is not a palindrome`;
  }
});