document.addEventListener("DOMContentLoaded", () => {

  const addBtn = document.getElementById("addDocBtn")
  const modal = document.getElementById("docModal")
  const cancelBtn = document.getElementById("cancelBtn")
  const saveBtn = document.getElementById("saveBtn")

  addBtn.onclick = () => modal.style.display = "flex"
  cancelBtn.onclick = () => modal.style.display = "none"
  saveBtn.onclick = () => {
  const name = docName.value.trim()
  const status = docStatus.value
  const date = docDate.value
  const people = docPeople.value

  if (!name || !date) {
    alert("Fill all fields")
    return
  }

  let statusClass = ""
  if (status === "Pending") statusClass = "pending"
  if (status === "Needs Signing") statusClass = "sign"
  if (status === "Completed") statusClass = "complete"

  const tbody = document.querySelector("table tbody")
  const row = document.createElement("tr")

  row.innerHTML = `
    <td><input type="checkbox"></td>
    <td>${name}</td>
    <td>
      <span class="status ${statusClass}">${status}</span>
      ${
        status === "Pending"
          ? `<br><span class="pname">Waiting for </span><span class="sname">${people} people</span>`
          : ""
      }
    </td>
    <td>${date}</td>
    <td><button>Preview</button></td>
  `

  tbody.prepend(row)

  modal.style.display = "none"
  docName.value = ""
  docPeople.value = ""
}

})