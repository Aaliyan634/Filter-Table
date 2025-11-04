function filterTable(category, clickedBtn) {
    let table = document.getElementById("myTable");
    let rows = table.getElementsByTagName("tr");
    table.style.display = "table";
    for (let i = 0; i < rows.length; i++) {
        let row = rows[i];
        if (i === 0) continue;
        if (category === "all" || row.classList.contains(category)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    }

    document.getElementById("searchBox").value = "";

    let btns = document.getElementsByClassName("btn");
    for (let i = 0; i < btns.length; i++) {
        btns[i].classList.remove("active");
    }

    clickedBtn.classList.add("active");
}

function searchFilter() {
    let input = document.getElementById("searchBox");
    let text = input.value.toLowerCase().trim();
    let table = document.getElementById("myTable");
    let rows = table.getElementsByTagName("tr");

    if (text === "") {
        table.style.display = "none";
        return;
    }

    table.style.display = "table";

    for (let i = 0; i < rows.length; i++) {
        if (i === 0) continue;

        let name = rows[i].cells[0].textContent.toLowerCase();

        if (name.indexOf(text) !== -1) {
            rows[i].style.display = "";
        } else {
            rows[i].style.display = "none";
        }
    }
}
