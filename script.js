const machines = [
    { id: 1, name: "เครื่องซักผ้า 01", price: 40, status: "available" },
    { id: 2, name: "เครื่องซักผ้า 02", price: 40, status: "busy" },
    { id: 3, name: "เครื่องซักผ้า 03", price: 40, status: "available" },
    { id: 4, name: "เครื่องซักผ้า 04", price: 40, status: "unavailable" }
];

const machineList = document.getElementById("machineList");

function showMachines() {
    machineList.innerHTML = "";

    machines.forEach(machine => {
        let statusText = "";
        let statusClass = "";

        if (machine.status === "available") {
            statusText = "ว่าง";
            statusClass = "available";
        } else if (machine.status === "busy") {
            statusText = "กำลังซัก";
            statusClass = "busy";
        } else {
            statusText = "ไม่พร้อมใช้งาน";
            statusClass = "unavailable";
        }

        machineList.innerHTML += `
            <div class="machine-card">
                <div class="machine-icon">🧺</div>
                <h3>${machine.name}</h3>
                <span class="status ${statusClass}">${statusText}</span>
                <h2>${machine.price} บาท</h2>
                <br>
                <button
                    onclick="bookMachine(${machine.id})"
                    ${machine.status !== "available" ? "disabled" : ""}
                >
                    ${machine.status === "available" ? "จองเครื่องนี้" : "ไม่สามารถจองได้"}
                </button>
            </div>
        `;
    });
}

function bookMachine(id) {
    const machine = machines.find(item => item.id === id);

    if (!machine || machine.status !== "available") return;

    const confirmBooking = confirm(`ต้องการจอง ${machine.name} ใช่หรือไม่?`);

    if (confirmBooking) {
        machine.status = "busy";

        document.getElementById("bookingList").innerHTML = `
            <h3>${machine.name}</h3>
            <p>สถานะ: จองสำเร็จ (จำลอง)</p>
            <p>ราคา: ${machine.price} บาท</p>
        `;

        showMachines();
        alert("จองเครื่องซักผ้าสำเร็จ!");
    }
}

showMachines();
