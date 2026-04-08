let passwordletters = "abcdefiugduvfyvgfrfjheAVEFVHDEFEVFWDKOJPEBNB1347353637027318@@$$^%&&*"

let passShow = document.getElementById("showPass")


function generatePassword() {
    let password = "";
    for (let i = 0; i < 8; i++) {
        let randomPass = Math.floor(Math.random() * passwordletters.length)

        password += passwordletters[randomPass]

    }

    passShow.innerHTML = password
   
}


