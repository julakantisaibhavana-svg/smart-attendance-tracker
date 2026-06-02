const grid = document.getElementById("studentGrid");

let students = [];

for(let i=1;i<=30;i++){

let id = "SID"+String(i).padStart(2,'0');

students.push(id);

let div = document.createElement("div");
document.addEventListener("DOMContentLoaded", function () {
    let today = new Date().toISOString().split("T")[0];
    document.getElementById("date").value = today;
});
div.className="student";

div.innerHTML = `
<label>
<input type="checkbox" value="${id}">
${id}
</label>
`;

grid.appendChild(div);

}

async function submitAttendance(){

let subject = document.getElementById("subject").value;
let date = document.getElementById("date").value;

let checkboxes = document.querySelectorAll("input[type=checkbox]");

let total = checkboxes.length;
let presentCount = 0;

// loop all students
for(let cb of checkboxes){

let status;

if(cb.checked){
status = "Present";
presentCount++;
}else{
status = "Absent";
}

await fetch("/saveAttendance",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
id:cb.value,
subject:subject,
date:date,
status:status
})
});

}

let absentCount = total - presentCount;

alert(
"Attendance Submitted!\n" +
"Present: " + presentCount + "\n" +
"Absent: " + absentCount + "\n" +
"Total: " + total
);

}
