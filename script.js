function addRecord() {
  let name = document.getElementById("name").value;
  let obtained = parseFloat(document.getElementById("obtained").value);
  let total = parseFloat(document.getElementById("total").value);
  let table = document.getElementById("recordTable").getElementsByTagName('tbody')[0];

  if (name === "" || isNaN(obtained) || isNaN(total) || total <= 0) {
    alert("Please enter valid details.");
    return;
  }

  let percentage = (obtained / total) * 100;

  let newRow = table.insertRow();
  newRow.insertCell(0).innerText = name;
  newRow.insertCell(1).innerText = obtained;
  newRow.insertCell(2).innerText = total;
  newRow.insertCell(3).innerText = percentage.toFixed(2) + "%";

  document.getElementById("name").value = "";
  document.getElementById("obtained").value = "";
  document.getElementById("total").value = "";
}
