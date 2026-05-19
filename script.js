function addBook() {

    let title = document.getElementById("title").value;
    let author = document.getElementById("author").value;
    let department = document.getElementById("department").value;
    let copies = document.getElementById("copies").value;

    let table = document.getElementById("bookList");

    let row = table.insertRow();

    row.insertCell(0).innerHTML = title;
    row.insertCell(1).innerHTML = author;
    row.insertCell(2).innerHTML = department;
    row.insertCell(3).innerHTML = copies;

}