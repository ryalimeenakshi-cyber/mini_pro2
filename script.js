const form = document.getElementById("registrationForm");

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const ticketType = document.getElementById("ticketType").value;

    // Ticket Summary
    document.getElementById("summary").style.display = "block";

    document.getElementById("sName").innerText = name;
    document.getElementById("sEmail").innerText = email;
    document.getElementById("sPhone").innerText = phone;
    document.getElementById("sTicket").innerText = ticketType;

    // Send Data to Backend
    const response = await fetch("http://localhost:5000/register", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name,
            email,
            phone,
            ticketType
        })

    });

    const data = await response.json();

    if (data.success) {

        document.getElementById("confirmation").style.display = "block";

    } else {

        alert(data.message);

    }

});