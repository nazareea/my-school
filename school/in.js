// Inputs
let title = document.getElementById('title');
let fee1 = document.getElementById('fee1');
let fee2 = document.getElementById('fee2');
let fee3 = document.getElementById('fee3');
let fee4 = document.getElementById('fee4');
let fee5 = document.getElementById('fee5');
let total = document.getElementById('total');
let count = document.getElementById('count');
let discount = document.getElementById('discount');
let submit = document.getElementById('submit');
let date = document.getElementById("date");
let category = document.getElementById('category');
let phone = document.getElementById('phone');
let search = document.getElementById('search');


let allTotal = document.getElementById('allTotal');
let studentsCount = document.getElementById('studentsCount');

let mood = "create";
let tmpIndex;

// Auto date
date.value = new Date().toISOString().split("T")[0];

// Load LocalStorage
let students = JSON.parse(localStorage.getItem("students")) || [];
showData();


// ######### NUMBER FORMATTING #############
function formatNumber(input) {
    let value = input.value.replace(/,/g, "");
    if (!isNaN(value) && value !== "") {
        input.value = Number(value).toLocaleString();
    }
}

// ######### TOTAL CALCULATION #############
function getTotal() {
    let f1 = fee1.value.replace(/,/g, "");
    let f2 = fee2.value.replace(/,/g, "");
    let f3 = fee3.value.replace(/,/g, "");
    let f4 = fee4.value.replace(/,/g, "");
    let f5 = fee5.value.replace(/,/g, "");
    let d = discount.value.replace(/,/g, "");


    if (f1 !== "") {
        let result = (+f1 + +f2 + +f3 + +f4 + +f5) - d;
        total.innerHTML = result.toLocaleString();
        total.style.background = "#040";
    } else {
        total.innerHTML = "";
        total.style.background = "#a00d02";
    }
}

// ######### SAVE DATA #############
function saveData() {

    // phone validation
    let phonePattern = /^0\d{9}$/;
    if (!phonePattern.test(phone.value)) {
        alert("Phone must start with 0 and be 10 digits");
        return;
    }

    if (title.value === "" || fee1.value === "") {
        alert("Name & Fee required");
        return;
    }

    let data = {
        title: title.value,
        phone: phone.value,
        fee1: fee1.value.replace(/,/g, ""),
        fee2: fee2.value.replace(/,/g, ""),
        fee3: fee3.value.replace(/,/g, ""),
        fee4: fee4.value.replace(/,/g, ""),
        fee5: fee5.value.replace(/,/g, ""),

        discount: discount.value,
        total: total.innerHTML.replace(/,/g, ""),
        date: date.value,
        category: category.value,
    };

    if (mood === "create") {
        let c = Number(count.value) || 1;
        for (let i = 0; i < c; i++) students.push(data);

    } else {
        students[tmpIndex] = data;
        mood = "create";
        submit.innerHTML = "Create";
        count.style.display = "block";
    }

    localStorage.setItem('students', JSON.stringify(students));

    clearData();
    showData();
}

// ######### SHOW DATA #############
function showData() {
    let tbody = document.getElementById("tbody");
    tbody.innerHTML = "";

    students.forEach((student, index) => {
        tbody.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${student.title}</td>
            <td>${student.phone}</td>
            <td>${Number(student.fee1).toLocaleString()}</td>
            <td>${Number(student.fee2).toLocaleString()}</td>
            <td>${Number(student.fee3).toLocaleString()}</td>
            <td>${Number(student.fee4).toLocaleString()}</td>
            <td>${Number(student.fee5).toLocaleString()}</td>

            <td>${student.discount}</td>
            <td>${Number(student.total).toLocaleString()}</td>
            <td>${student.date}</td>
            <td>${student.category}</td>
            <td><button onclick="update(${index})">Update</button></td>
            <td><button onclick="deleteData(${index})">Delete</button></td>
        </tr>`;
    });

    calcAllTotals();
    showLength();
}

// ######### DELETE DATA #############
function deleteData(index) {
    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
    showData();
}

function deleteAll() {
    students = [];
    localStorage.setItem("students", JSON.stringify(students));
    showData();
}

// ######### CLEAR #############
function clearData() {
    title.value = "";
    phone.value = "";
    fee1.value = "";
    fee2.value = "";
    fee3.value = "";
    fee4.value = "";
    fee5.value = "";

    discount.value = "";
    total.innerHTML = "";
    category.value = "";
    count.value = "";
}

// ######### UPDATE #############
function update(index) {
    let s = students[index];

    title.value = s.title;
    phone.value = s.phone;
    fee1.value = Number(s.fee1).toLocaleString();
    fee2.value = Number(s.fee2).toLocaleString();
    fee3.value = Number(s.fee3).toLocaleString();
    fee4.value = Number(s.fee4).toLocaleString();
    fee5.value = Number(s.fee5).toLocaleString();

    discount.value = s.discount;
    category.value = s.category;
    date.value = s.date;

    getTotal();

    count.style.display = "none";
    submit.innerHTML = "Update";
    mood = "update";
    tmpIndex = index;
}

// ######## TOTAL OF ALL ###########
function calcAllTotals() {
    let sum = 0;
    students.forEach(s => sum += Number(s.total));
    allTotal.innerHTML = "Total of all = " + sum.toLocaleString();
    console.log("this is my", allTotal )
}

// ######## COUNT ###########
function showLength() {
    studentsCount.innerHTML = "Students count = " + students.length;
}

// ######## SEARCH ###########
function searchData(value) {
    let tbody = document.getElementById("tbody");
    tbody.innerHTML = "";

    students.forEach((s, index) => {
        if (
            s.title.toLowerCase().includes(value.toLowerCase()) ||
            s.category.toLowerCase().includes(value.toLowerCase())
        ) {
            tbody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${s.title}</td>
                <td>${s.phone}</td>
                <td>${Number(s.fee1).toLocaleString()}</td>
                <td>${Number(s.fee2).toLocaleString()}</td>
                <td>${Number(s.fee3).toLocaleString()}</td>
                <td>${Number(s.fee4).toLocaleString()}</td>
                <td>${Number(s.fee5).toLocaleString()}</td>
                <td>${s.discount}</td>
                <td>${Number(s.total).toLocaleString()}</td>
                <td>${s.date}</td>
                <td>${s.category}</td>
                <td><button onclick="update(${index})">Update</button></td>
                <td><button onclick="deleteData(${index})">Delete</button></td>
            </tr>`;
        }
    });
}

// ######## PRESS ENTER → NEXT INPUT ###########
let inputs = document.querySelectorAll("input");

inputs.forEach((input, index) => {
    input.addEventListener("keydown", function(e) {
        if (e.key === "Enter") {
            e.preventDefault();
            let next = inputs[index + 1];
            if (next) next.focus();
        }
    });
});
