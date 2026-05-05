let record = [];
let totalhour = 0;
let input = document.getElementById("hours");

const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

document.getElementById("submit-button").addEventListener("click", async function () {
    const val = input.value.trim();
    
    // 1. Pag-validate kung talagang may nilagay o nagmamarunong lang
    if (val !== "" && Number(val) > 0) {
        let hour = Number(val);
        totalhour += hour;
        record.push(hour);

        document.getElementById("hoursValue").textContent = totalhour;
        document.getElementById("record").textContent = record.join(", ");
        
        input.value = "";
        input.focus();
        
        // Success Message (Toxic Version)
        document.getElementById("Message").textContent = "Nakalusot ka pa, ha?!";
        await wait(1500); 
        document.getElementById("Message").textContent = "LAYAS!"; // Telling them to f-off
        await wait(1000);
        document.getElementById("Message").textContent = "";
    }
    else {
        // Error Message (Galit Version)
        document.getElementById("Message").textContent = "B*BO! AYUSIN MO INPUT MO!";
        await wait(1000); 
        document.getElementById("Message").textContent = "G*GO, LAYAS NA SABI!";
        await wait(1000); 
        document.getElementById("Message").textContent = "";
    }
});
