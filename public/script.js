async function saveAttendance(){

let id = document.getElementById("sid").value;
let status = document.getElementById("status").value;

await fetch("/saveAttendance",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
id:id,
date:new Date().toISOString().slice(0,10),
status:status
})
});

alert("Attendance Saved Successfully");

}
async function loadStudents(){

let res = await fetch("/getStudents");
let students = await res.json();

let table = document.getElementById("studentTable");

students.forEach(s => {

table.innerHTML += `
<tr>
<td>${s.id}</td>
<td>${s.name}</td>
<td>${s.course}</td>

<td>
<select id="status-${s.id}">
<option>Present</option>
<option>Absent</option>
</select>
</td>

</tr>
`;

});

}

if(document.getElementById("studentTable")){
loadStudents();
}

async function submitAttendance(){

let res = await fetch("/getStudents");
let students = await res.json();

students.forEach(async s => {

let status = document.getElementById("status-"+s.id).value;

await fetch("/saveAttendance",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
id:s.id,
date:new Date().toISOString().slice(0,10),
status:status
})
});

});

alert("Attendance Saved for All Students");

}

async function saveMarks(){

let id = document.getElementById("studentId").value;
let marks = document.getElementById("marks").value;

await fetch("/saveMarks",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
id:id,
marks:marks
})
});

alert("Marks Saved Successfully");

}
function searchStudent(){

let input = document.getElementById("searchBox").value.toLowerCase();
let rows = document.querySelectorAll("#studentTable tr");

rows.forEach(row => {

let name = row.children[1].innerText.toLowerCase();

if(name.includes(input)){
row.style.display = "";
}
else{
row.style.display = "none";
}

});

}