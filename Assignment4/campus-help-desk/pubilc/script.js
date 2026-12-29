const form = document.getElementById("requestForm");

const studentName = document.getElementById("studentName");
const email = document.getElementById("email");
const category = document.getElementById("category");
const description = document.getElementById("description");
const priority = document.getElementById("priority");

const requestId = document.getElementById("requestId");

const requestList = document.getElementById("requestList");

const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");


// Load all requests when page opens
loadRequests();


// ----------------------------------
// GET ALL REQUESTS
// ----------------------------------

async function loadRequests() {

    try {

        const response = await fetch("/api/requests");

        const requests = await response.json();

        displayRequests(requests);

    } catch (error) {

        console.error(error);

        requestList.innerHTML =
            "<p>Unable to load requests.</p>";
    }
}


// ----------------------------------
// DISPLAY REQUESTS
// ----------------------------------

function displayRequests(requests) {

    requestList.innerHTML = "";

    if (requests.length === 0) {

        requestList.innerHTML = `
            <p class="no-requests">
                No requests submitted yet.
            </p>
        `;

        return;
    }


    requests.forEach(request => {

        const card = document.createElement("div");

        card.className = "request-card";

        card.innerHTML = `

            <h3>${request.category}</h3>

            <p>
                <strong>Student:</strong>
                ${request.studentName}
            </p>

            <p>
                <strong>Email:</strong>
                ${request.email}
            </p>

            <p>
                <strong>Problem:</strong>
                ${request.description}
            </p>

            <p>
                <strong>Priority:</strong>

                <span class="priority ${request.priority.toLowerCase()}">
                    ${request.priority}
                </span>
            </p>

            <button
                class="edit-btn"
                onclick="editRequest(${request.id})"
            >
                Edit
            </button>

            <button
                class="delete-btn"
                onclick="deleteRequest(${request.id})"
            >
                Delete
            </button>
        `;


        requestList.appendChild(card);

    });
}


// ----------------------------------
// POST / CREATE REQUEST
// ----------------------------------

form.addEventListener("submit", async function (event) {

    event.preventDefault();


    const data = {

        studentName: studentName.value,

        email: email.value,

        category: category.value,

        description: description.value,

        priority: priority.value

    };


    try {

        // If requestId exists, update request
        if (requestId.value) {

            await fetch(
                `/api/requests/${requestId.value}`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(data)
                }
            );

            alert("Request updated successfully.");

        }

        // Otherwise create new request
        else {

            await fetch(
                "/api/requests",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(data)
                }
            );

            alert("Request submitted successfully.");
        }


        resetForm();

        loadRequests();

    } catch (error) {

        console.error(error);

        alert("Something went wrong.");
    }

});


// ----------------------------------
// GET SINGLE REQUEST
// ----------------------------------

async function editRequest(id) {

    try {

        const response =
            await fetch(`/api/requests/${id}`);

        const request =
            await response.json();


        requestId.value = request.id;

        studentName.value = request.studentName;

        email.value = request.email;

        category.value = request.category;

        description.value = request.description;

        priority.value = request.priority;


        submitBtn.textContent = "Update Request";

        cancelBtn.style.display = "inline-block";


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } catch (error) {

        console.error(error);

    }
}


// ----------------------------------
// DELETE REQUEST
// ----------------------------------

async function deleteRequest(id) {

    const confirmDelete =
        confirm("Are you sure you want to delete this request?");


    if (!confirmDelete) {
        return;
    }


    try {

        await fetch(
            `/api/requests/${id}`,
            {
                method: "DELETE"
            }
        );


        alert("Request deleted successfully.");

        loadRequests();

    } catch (error) {

        console.error(error);

    }
}


// ----------------------------------
// CANCEL EDIT
// ----------------------------------

function cancelEdit() {

    resetForm();

}


// ----------------------------------
// RESET FORM
// ----------------------------------

function resetForm() {

    form.reset();

    requestId.value = "";

    submitBtn.textContent = "Submit Request";

    cancelBtn.style.display = "none";

}