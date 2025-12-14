var details = document.getElementById("details");
var empid = document.getElementById("empid");
var empname = document.getElementById("empname");
var dpt = document.getElementById("dpt");
var gender = document.querySelector("input[name=gender]:checked");
var add = document.getElementById("btn-add");

add.addEventListener("mousedown", addEmployee);

function addEmployee() {
  let id = empid.value;
  let name = empname.value;
  let dp = dpt.value;


  //   let gen=gender.value
  if (!id || !name || !dp) {
    alert("Fill the details");
    return;
  }
  console.log(id);
  console.log(name);
  console.log(dp);
  //   console.log(gen);

  let row = ` <tr class="data">
                <td>${id}</td>
                <td>${name}</td>
                <td>${dp}</td>
                <td>-</td>
            </tr>`;

  details.innerHTML = details.innerHTML + row;
  empid.value='';
  empname.value=''; 
}
