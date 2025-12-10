// =======================================
// 1. LOGIN AUTHENTICATION
// =======================================
function login() {
    let u = document.getElementById("user").value;
    let p = document.getElementById("pass").value;

    if (u === "user" && p === "user") {
        alert("Login Sukses!");

        document.getElementById("loginPage").style.display = "none";
        document.getElementById("mainPage").style.display = "block";
    } 
    else {
        alert("Login Gagal! Username atau Password salah.");
    }
}

// =======================================
// 2. CHAT MESSAGE
// =======================================
function sendMessage() {
    let msg = document.getElementById("message").value;
    if (msg.trim() === "") return;

    let chatBox = document.getElementById("chatBox");
    chatBox.innerHTML += `<div>${msg}</div>`;

    document.getElementById("message").value = "";
    chatBox.scrollTop = chatBox.scrollHeight;
}


// =======================================
// 3. IMAGE PICKER
// =======================================
function pickImage() {
    let file = document.getElementById("imageSelect").value;
    let img = document.getElementById("previewImage");

    if (file !== "") {
        img.src = file;
        img.style.display = "block";
        alert("Nama file: " + file);
    } else {
        img.style.display = "none";
    }
}
