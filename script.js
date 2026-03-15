const passwordLength=document.getElementById("passwordLength")
const includeUppercase=document.getElementById("includeUppercase")
const includeSpecial=document.getElementById("includeSpecial")
const includeNumbers=document.getElementById("includeNumbers")
const generateBtn=document.getElementById("generateBtn")
const reset=document.getElementById("resetBtn")
const passwordOutput=document.getElementById("passwordOutput")
const errorMessage=document.getElementById("errorMessage")

const UPPER="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const LOWER="abcdefghijklmnopqrstuvwxyz"
const NUMBERS="0123456789"
const SPECIAL_CHAR="!@#$%^&*()-_=+[]{}|;:,.<>?"

function showError(message){
    errorMessage.style.color="red"
    errorMessage.innerText=message
    passwordOutput.innerText=""
}

function clearError(){
    errorMessage.innerText=""
}

function validateInput(){
    let length=passwordLength.value
    
    if(!length || length===""){
        showError("❌ Please enter password length")
        return false
    }
    
    length=parseInt(length)
    if(isNaN(length) || length<=0){
        showError("❌ Password length must be greater than 0")
        return false
    }
    
    if(!includeUppercase.checked && !includeSpecial.checked && !includeNumbers.checked){
        showError("❌ Please select at least one character type")
        return false
    }

    const guaranteedCount = 1 + (includeUppercase.checked ? 1 : 0) + (includeSpecial.checked ? 1 : 0) + (includeNumbers.checked ? 1 : 0)
    if(length < guaranteedCount){
        showError(`❌ Password length must be at least ${guaranteedCount} to include the selected character types`)
        return false
    }
    
    clearError()
    return true
}

function generatePassword(){
    let chars=LOWER  
    let password=""
    let length=parseInt(passwordLength.value)
    
    if(includeUppercase.checked){
        password+=UPPER[Math.floor(Math.random()*UPPER.length)]
        chars+=UPPER
    }
    if(includeSpecial.checked){
        password+=SPECIAL_CHAR[Math.floor(Math.random()*SPECIAL_CHAR.length)]
        chars+=SPECIAL_CHAR
    }
    if(includeNumbers.checked){
        password+=NUMBERS[Math.floor(Math.random()*NUMBERS.length)]
        chars+=NUMBERS
    }
    
    password+=LOWER[Math.floor(Math.random()*LOWER.length)]
    
    let remainingLength=length-password.length
    for(let i=0; i<remainingLength; i++){
        let randomIdx=Math.floor(Math.random()*chars.length)
        password+=chars[randomIdx]
    }
    
    password=password.split('').sort(() => 0.5 - Math.random()).join('')
    
    return password
}

generateBtn.addEventListener("click", function(){
    if(validateInput()){
        let newPassword=generatePassword()
        passwordOutput.innerText=newPassword
    }
})

reset.addEventListener("click", function(){
    passwordOutput.innerText=""
errorMessage.innerText=""
    passwordLength.value=""
    includeUppercase.checked=false
    includeSpecial.checked=false
    includeNumbers.checked=false
})




