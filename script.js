const itemsDiv = document.getElementById("items");

/* เพิ่มหลายรายการ */
function addItems() {
  const count = parseInt(document.getElementById("itemCount").value);
  if (!count) return;

  for (let i = 0; i < count; i++) {
    addItem();
  }
  updateCount();
}

/* เพิ่ม 1 รายการ */
function addItem() {
  const div = document.createElement("div");
  div.className = "item";

  div.innerHTML = `
    <span></span>
    <input type="text" placeholder="ชื่อรายการ">
    <input type="text" placeholder="ราคา" oninput="formatNumber(this)">
    <button class="remove" onclick="removeItem(this)">−</button>
  `;

  itemsDiv.appendChild(div);
  updateIndex();
}

/* ลบรายการ */
function removeItem(btn) {
  btn.parentElement.remove();
  updateIndex();
  updateCount();
}

/* อัปเดตเลขรายการ */
function updateIndex() {
  document.querySelectorAll(".item").forEach((item, i) => {
    item.querySelector("span").textContent = `รายการที่ ${i + 1}`;
  });
}

/* อัปเดตจำนวนรายการ */
function updateCount() {
  document.getElementById("itemCount").value =
    document.querySelectorAll(".item").length;
}

/* ใส่ , อัตโนมัติ */
function formatNumber(input) {
  let value = input.value.replace(/,/g, "").replace(/\D/g, "");
  input.value = value.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/* คำนวณ */
function calculate() {
  const interestRate =
    parseFloat(document.getElementById("interest").value) / 100;
  const months = parseInt(document.getElementById("months").value);

  if (!months || !interestRate) return;

  let total = 0;
  let listHTML = "";

  document.querySelectorAll(".item").forEach((item, i) => {
    const name = item.children[1].value || "-";
    const price =
      parseFloat(item.children[2].value.replace(/,/g, "")) || 0;

    total += price;
    listHTML += `${i + 1}) ${name} – ${price.toLocaleString()} บาท<br>`;
  });

  const interestTotal = total * interestRate * months;
  const interestPerMonth = interestTotal / months;
  const grandTotal = total + interestTotal;
  const perMonth = grandTotal / months;

  document.getElementById("result").innerHTML = `
    <strong>รายการสินค้า</strong><br>
    ${listHTML}<br>
    รวมราคาสินค้า: ${total.toLocaleString()} บาท<br>
    ดอกเบี้ยต่อเดือน: ${interestPerMonth.toFixed(2)} บาท<br>
    ดอกเบี้ยรวม: ${interestTotal.toFixed(2)} บาท<br>
    ยอดรวมทั้งหมด: ${grandTotal.toFixed(2)} บาท<br>
    ผ่อนเดือนละ: ${perMonth.toFixed(2)} บาท
  `;
}