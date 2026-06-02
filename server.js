const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.listen(3000, () => {
  console.log("Server running on port http://localhost:3000");
});


// ✅ GET ALL STUDENTS
app.get("/getStudents",(req,res)=>{
let students = JSON.parse(fs.readFileSync("students.json"));
res.json(students);
});


// ✅ GET SINGLE STUDENT
app.get("/getStudent/:id",(req,res)=>{
let students = JSON.parse(fs.readFileSync("students.json"));
let student = students.find(s => s.id === req.params.id);
res.json(student);
});


// ✅ SAVE ATTENDANCE
app.post("/saveAttendance",(req,res)=>{

let attendance = JSON.parse(fs.readFileSync("attendance.json"));

attendance.push({
id:req.body.id,
subject:req.body.subject,
date:req.body.date,
status:req.body.status
});

fs.writeFileSync("attendance.json",
JSON.stringify(attendance,null,2));

res.json({message:"Attendance Saved"});
});
// ✅ GET ALL ATTENDANCE
app.get("/getAllAttendance",(req,res)=>{
let attendance = JSON.parse(fs.readFileSync("attendance.json"));
res.json(attendance);
});

// ✅ GET ALL MARKS
app.get("/getAllMarks",(req,res)=>{
let marks = JSON.parse(fs.readFileSync("marks.json"));
res.json(marks);
});

// ✅ GET ATTENDANCE (RAW)
app.get("/getAttendance/:id",(req,res)=>{

let attendance = JSON.parse(fs.readFileSync("attendance.json"));

let data = attendance.filter(a => a.id === req.params.id);

res.json(data);
});


// ✅ SUBJECT-WISE ATTENDANCE
app.get("/getSubjectAttendance/:id",(req,res)=>{

let attendance = JSON.parse(fs.readFileSync("attendance.json"));

let data = attendance.filter(a => a.id === req.params.id);

let result = {};

data.forEach(a => {

if(!result[a.subject]){
result[a.subject] = {present:0,total:0};
}

if(a.status === "Present"){
result[a.subject].present++;
}

result[a.subject].total++;

});

res.json(result);

});


// ✅ SAVE MARKS
app.post("/saveMarks",(req,res)=>{

let marks = JSON.parse(fs.readFileSync("marks.json"));

marks.push({
id:req.body.id,
subject:req.body.subject,
marks:req.body.marks
});

fs.writeFileSync("marks.json",
JSON.stringify(marks,null,2));

res.json({message:"Marks Saved"});
});


// ✅ GET MARKS (RAW)
app.get("/getMarks/:id",(req,res)=>{

let marks = JSON.parse(fs.readFileSync("marks.json"));

let data = marks.filter(m => m.id === req.params.id);

res.json(data);
});


// ✅ SUBJECT-WISE MARKS
app.get("/getSubjectMarks/:id",(req,res)=>{

let marks = JSON.parse(fs.readFileSync("marks.json"));

let data = marks.filter(m => m.id === req.params.id);

let result = {};

data.forEach(m => {
result[m.subject] = Number(m.marks);
});

res.json(result);

});
app.post("/teacherLogin",(req,res)=>{

let teachers = JSON.parse(fs.readFileSync("teachers.json"));

let teacher = teachers.find(
t => t.id === req.body.id && t.password === req.body.password
);

if(teacher){
res.json({success:true});
}else{
res.json({success:false});
}

});