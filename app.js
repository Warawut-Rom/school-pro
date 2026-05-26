const WEBAPP_URL =
"https://script.google.com/macros/s/AKfycbxZ5jlMSQfRB-hMWN8buyswUCR6M85XkQmivp22Qt13TBaIQ5ZiOcSzHxKSp6pfksZEdw/exec";

const students = [

{
id:"M101",
name:"เด็กชายกิตติภูมิ ร่มเริง"
},

{
id:"M102",
name:"เด็กชายณัฐชนน ยินดี"
}

];

const tbody =
document.getElementById("studentTable");

students.forEach(student=>{

tbody.innerHTML += `
<tr id="${student.id}">
<td>${student.id}</td>
<td>${student.name}</td>
<td class="status">-</td>
</tr>
`;

});

let presentCount = 0;

function onScanSuccess(decodedText){

const student = students.find(
s=>s.id===decodedText
);

if(student){

const row =
document.getElementById(student.id);

if(
row.querySelector(".status")
.innerText !== "มา"
){

row.querySelector(".status")
.innerText = "มา";

presentCount++;

document.getElementById(
"presentCount"
).innerText = presentCount;

fetch(WEBAPP_URL,{

method:"POST",

body:JSON.stringify({

studentId:student.id,
name:student.name,
classroom:"ม.1/1",

activity:
document.getElementById(
"activity"
).value,

status:"มา"

})

});

alert(
"เช็คชื่อสำเร็จ : "
+ student.name
);

}

}

}

const html5QrCode =
new Html5Qrcode("reader");

Html5Qrcode.getCameras()
.then(devices => {

if(devices.length){

html5QrCode.start(

devices[0].id,

{
fps:10,
qrbox:250
},

onScanSuccess

);

}

});