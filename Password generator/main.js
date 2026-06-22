
const lengthSlider =
document.getElementById("length");

const lengthValue =
document.getElementById("lengthValue");


lengthSlider.addEventListener(
"input",
()=>{
    lengthValue.textContent =
    lengthSlider.value;
}
);



function generatePassword(){


let length =
Number(lengthSlider.value);


let chars =
"abcdefghijklmnopqrstuvwxyz";


if(
document.getElementById("uppercase").checked
){
    chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
}


if(
document.getElementById("numbers").checked
){
    chars += "0123456789";
}


if(
document.getElementById("symbols").checked
){
    chars += "!@#$%^&*()_+-={}[]<>?";
}



let password = "";


for(
let i=0;
i<length;
i++
){

let random =
Math.floor(
Math.random()*chars.length
);

password += chars[random];

}



document.getElementById("password")
.value = password;


checkStrength(
password.length,
chars
.length
);


}




function checkStrength(length, variety){


let strength =
document.getElementById("strengthText");


if(
length >= 16 &&
variety > 70
){

strength.textContent="Strong";
strength.style.color="green";

}

else if(
length >= 12 &&
variety > 40
){

strength.textContent="Medium";
strength.style.color="orange";

}

else{

strength.textContent="Weak";
strength.style.color="red";

}

}




function copyPassword(){


let password =
document.getElementById("password");


navigator.clipboard.writeText(
password.value
);


alert("Password copied!");

}



