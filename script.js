let data = JSON.parse(localStorage.getItem("siteData")) || [];

function addEntry() {
    let site = document.getElementById("siteName").value;
    let date = document.getElementById("reportDate").value;
    let worker = document.getElementById("worker").value;
    let work = document.getElementById("workItem").value;
    let qty = document.getElementById("quantity").value;
    let unit = document.getElementById("unit").value;

    if (!site || !date || !worker || !work || !qty || !unit) {
        alert("Please fill all fields");
        return;
    }

    data.push({ site, date, worker, work, qty, unit });
    localStorage.setItem("siteData", JSON.stringify(data));

    showData();
}

function showData() {
    let table = document.getElementById("records");
    table.innerHTML = "";

    data.forEach(e => {
        table.innerHTML += `
        <tr>
            <td>${e.date}</td>
            <td>${e.worker}</td>
            <td>${e.work}</td>
            <td>${e.qty}</td>
            <td>${e.unit}</td>
        </tr>`;
    });
}

showData();
