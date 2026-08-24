function KaranLikMod(){
    document.body.classList.toggle("dark-mode");
    localStorage.setItem("tema","karanlik");
    if(localStorage.getItem("tema")=== "karanlık"){
        document.body.classList.add("dark-mode");
    }
    if(document.body.classList.contains("dark-mode")) {
        localStorage.setItem("tema","karanlık");
    } else {
     localStorage.setItem("tema","aydinlik")   
    }
}
function aramaYap(){
    let input = document.getElementById("aramaKutusu").value.toLowerCase();
    let buttons =document.querySelectorAll("button");
    buttons.forEach(buton=> {
        let buttonText=buton.innerText.toLowerCase();
        if (buttonText.includes("mamul")|| buttonText.includes("kek")||buttonText.includes("kuymak")){
            if(buttonText.includes(input)){
                button.style.display="";
            } else {
                buton.style.display="none";
            }
        }
    });
}



    