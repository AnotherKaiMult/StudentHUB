const hourInput = document.getElementById('hours');
const subjectInput = document.getElementById('subject');
const dateInput = document.getElementById('date');
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

document.getElementById('submit-button').addEventListener('click', async function () {
    if (
        hourInput.value.trim() !== "" &&
        Number(hourInput.value) > 0 &&
        subjectInput.value.trim() !== "" &&
        dateInput.value.trim() !== ""
    ) {
        let hour = Number(hourInput.value);

        fetch("http://127.0.0.1:5000/add", {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                hours: hour,
                subject: subjectInput.value,
                date: dateInput.value
            })
        })
        .then(response => response.json())
        .then(() => {
            return fetch("http://127.0.0.1:5000/get");
        })
        .then(response => response.json())
        .then(data => {
            let total = 0;
            let text = "";

            for (let i = 0; i < data.record.length; i++) {
                let r = data.record[i];

                let subject = r.subject ? r.subject : "No subject";
                let date = r.date ? r.date : "No date";

                total += r.hours;
                text += `\n${subject} - ${r.hours}h - ${date}<br>`;
            }

            document.getElementById('hoursValue').textContent = total;
            document.getElementById('record').innerHTML = text;
        })
        .catch(error => console.error('Error:', error));

        // clear inputs
        hourInput.value = '';
        subjectInput.value = '';
        dateInput.value = '';
        hourInput.focus();

        document.getElementById('Message').textContent = 'Added!';
        await wait(1000);
        document.getElementById('Message').textContent = '';

    } else {
        document.getElementById('Message').textContent = 'Fill all fields!';
        await wait(1000);
        document.getElementById('Message').textContent = '';
    }
});

function loadData() {
    fetch("http://127.0.0.1:5000/get")
    .then(response => response.json())
    .then(data => {
        let total = 0;
        let text = "";

        for (let i = 0; i < data.record.length; i++) {
            let r = data.record[i];

            let subject = r.subject ? r.subject : "No subject";
            let date = r.date ? r.date : "No date";

            total += r.hours;
            text += `${subject} - ${r.hours}h - ${date}<br>`;
        }

        document.getElementById('hoursValue').textContent = total;
        document.getElementById('record').innerHTML = text;
    })
    .catch(error => console.error('Error:', error));
}

loadData();