function getpassword(){
  const length = document.getElementById("length").value;
  let password = document.getElementById("password");
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=";
  let generatedPassword = "";
    if(length < 4){
    alert("Password length should be at least 4 characters.");
    return;
  }
  else if(length > 20){
    alert("Password length should not exceed 20 characters.");
    return;
  } 
  else{
    for(let i=0; i<length; i++){
    let randomindex = Math.floor(Math.random() * chars.length);
    generatedPassword += chars[randomindex];
  }
  }
  password.innerText = `${generatedPassword}`;
  document.getElementById("result").style.display = "block";
  console.log(generatedPassword);
  
} 