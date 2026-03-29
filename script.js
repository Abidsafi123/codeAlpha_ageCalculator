const ageCalculator = ()=>{
    let dob = document.getElementById("dob").value
    let result =document.getElementById("result")

    if(!dob){
        result.innerHTML = "Please enter your DOB";
        result.style.color="red"
        return;

    }

    let dateOfBirth = new Date(dob)
    let today = new Date()
    let years = today.getFullYear()-dateOfBirth.getFullYear();
    let months = today.getMonth()-dateOfBirth.getMonth();

    const days = today.getDate()-dateOfBirth.getDate()
    if(days<0){
        months--;
        days+=30
    }
    if(months<0){
        years--;
        months+=12
    }
     result.style.color = "white"
    result.innerHTML = `You are ${years} years ${months} months and ${days} days old.`
 
}