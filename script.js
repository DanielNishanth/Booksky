let overlay = document.getElementById("overlay");
let popupBox = document.getElementById("popup-box");
let addPopupBtn = document.getElementById("add-popup-btn");
let cancelPopup = document.getElementById("cancel-popup");

addPopupBtn.addEventListener("click", function () {
    overlay.style.display = "block";
    popupBox.style.display = "block";
});

cancelPopup.addEventListener("click", function () {
    overlay.style.display = "none";
    popupBox.style.display = "none";
});

let addBook = document.getElementById("add-book");
let container = document.getElementById("book-container");

addBook.addEventListener("click", function () {

    let title = document.getElementById("book-title").value;
    let author = document.getElementById("book-author").value;
    let description = document.getElementById("book-description").value;

    if(title=="" || author=="" || description==""){
        alert("Please fill all fields");
        return;
    }

    let div = document.createElement("div");
    div.setAttribute("class","book-card");

    div.innerHTML=`
        <h2>${title}</h2>
        <h4>${author}</h4>
        <p>${description}</p>
        <button onclick="deleteBook(event)">Delete</button>
    `;

    container.append(div);

    overlay.style.display="none";
    popupBox.style.display="none";

    document.getElementById("book-title").value="";
    document.getElementById("book-author").value="";
    document.getElementById("book-description").value="";
});

function deleteBook(event){
    event.target.parentElement.remove();
}

let titleInput = document.getElementById("book-title");
let authorInput = document.getElementById("book-author");
let descriptionInput = document.getElementById("book-description");

// Book Title -> Author
titleInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        authorInput.focus();
    }
});

// Author -> Description
authorInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        descriptionInput.focus();
    }
});

// Description -> Add Book
descriptionInput.addEventListener("keydown", function(event) {
    if (event.ctrlKey && event.key === "Enter") {
        event.preventDefault();
        document.getElementById("add-book").click();
    }
});