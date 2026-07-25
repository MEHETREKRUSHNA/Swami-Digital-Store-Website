const sheetURL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vSJpO86dzV7nPelVsFMWxKL26-DiRkmoFLFI26p6riBsJZGAUAXjQnMFcBsH_TihwlFzNUhtujVOsb_/pub?output=csv";


const updateURL =
"https://script.google.com/macros/s/AKfycbwKKGpUIwfGXK5eDAPlswjdb3QDRAPuMAFb9C0l3aLghsNz5REHegxIZgHYqpM1Uanh/exec";



fetch(sheetURL)

.then(response => response.text())

.then(data => {


let rows = data.split("\n");


let table = document.getElementById("orderTable");


let orderCount = 0;
let totalRevenue = 0;
let bookCount = 0;



rows.slice(1).forEach((row,index)=>{


let columns = row.split(",");



if(columns.length >= 5){


orderCount++;

bookCount++;



if(columns[4].includes("₹49"))
{
totalRevenue += 49;
}

else if(columns[4].includes("₹99"))
{
totalRevenue += 99;
}



let status = columns[6] || "📥 Delivered";



let tr = document.createElement("tr");



tr.innerHTML = `

<td>${columns[0]}</td>

<td>${columns[1]}</td>

<td>${columns[2]}</td>


<td>

<a href="https://wa.me/91${columns[3]}" target="_blank">

${columns[3]}

</a>

</td>


<td>${columns[4]}</td>


<td>${columns[5] || "-"}</td>


<td>

<select class="status-select" data-row="${index+2}">


<option ${status=="⏳ Pending"?"selected":""}>
⏳ Pending
</option>


<option ${status=="📥 Delivered"?"selected":""}>
📥 Delivered
</option>


<option ${status=="💳 Payment Received"?"selected":""}>
💳 Payment Received
</option>


<option ${status=="❌ Cancelled"?"selected":""}>
❌ Cancelled
</option>


</select>

</td>

`;



table.appendChild(tr);


}



});





document.getElementById("totalOrders").innerHTML =
orderCount;


document.getElementById("totalRevenue").innerHTML =
"₹"+totalRevenue;


document.getElementById("totalBooks").innerHTML =
bookCount;





// STATUS UPDATE

document.querySelectorAll(".status-select")
.forEach(function(select){


select.addEventListener("change",function(){


let row = this.dataset.row;

let status = this.value;



fetch(updateURL,{

method:"POST",

mode:"no-cors",

body:JSON.stringify({

row:row,

status:status

})

});


alert("Status Updated ✅");


});


});



})



.catch(error=>{

console.log("Error:",error);

});






// SEARCH

document.getElementById("searchOrder")
.addEventListener("keyup",function(){


let value=this.value.toLowerCase();


let rows=document.querySelectorAll("#orderTable tr");


rows.forEach(function(row,index){


if(index===0)return;


let text=row.innerText.toLowerCase();


if(text.includes(value))
{
row.style.display="";
}

else
{
row.style.display="none";
}


});


});

// eBook Add System


function addBook(){


let title =
document.getElementById("bookTitle").value;


let price =
document.getElementById("bookPrice").value;


let category =
document.getElementById("bookCategory").value;



if(title==""){

alert("Enter Book Name");

return;

}



let table =
document.getElementById("ebookTable");



let row =
table.insertRow();



row.innerHTML=`

<td>${title}</td>

<td>₹${price}</td>

<td>${category}</td>

<td>

<button class="delete-btn"
onclick="this.parentElement.parentElement.remove()">

Delete

</button>

</td>

`;


}
document.querySelector(".menu-btn")
.onclick=function(){

document.querySelector(".admin-sidebar")
.classList.toggle("show");

}
const menuBtn = document.querySelector(".menu-btn");

const sidebar = document.querySelector(".admin-sidebar");


if(menuBtn){

menuBtn.addEventListener("click",()=>{

sidebar.classList.toggle("active");

});

}
