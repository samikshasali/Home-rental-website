// ===================== STORAGE KEYS =====================
const PROPERTY_KEY = "properties";
const USER_KEY = "loggedInUser";

// ===================== DEFAULT PROPERTIES =====================
const defaultProperties = [
    { name: "Luxury Family House", location: "Pune", price: 25000, image: "images/image1.jpg" },
    { name: "Modern White Villa", location: "Mumbai", price: 50000, image: "images/image2.jpg" },
    { name: "Classic Bungalow", location: "Bangalore", price: 30000, image: "images/image3.jpg" },
    { name: "Lake View House", location: "Goa", price: 60000, image: "images/image4.jpg" },
    {name: "Mountain View Villa",location: "Mahabaleshwar",price: 72000,image: "images/home5.jpg"},
    {name: "City Apartment",location: "Hyderabad",price: 18000,image: "images/home6.jpg"},
    {name: "Premium Duplex",location: "Delhi",price: 45000,image: "images/home7.jpg"},
    {name: "Sea Facing Villa",location: "Chennai",price: 80000,image: "images/home8.jpg"}

];

// ===================== LOAD PROPERTIES =====================
let properties = JSON.parse(localStorage.getItem(PROPERTY_KEY)) || defaultProperties;

// ===================== DISPLAY PROPERTIES =====================
function displayProperties(data) {
    const container = document.getElementById("propertyList");
    if (!container) return;

    if (data.length === 0) {
        container.innerHTML = "<p>No properties found</p>";
        return;
    }

    let user = JSON.parse(localStorage.getItem(USER_KEY));

    let output = "";

    data.forEach((p, index) => {

        let deleteBtn = "";

        // ONLY broker can see delete button
        if (user && user.role === "broker") {
            deleteBtn = `<button onclick="deleteProperty(${index})">Delete</button>`;
        }

        output += `
        <div class="card">
            <img src="${p.image}">
            <h3>${p.name}</h3>
            <p>📍 ${p.location}</p>
            <p>₹${p.price}</p>
            ${deleteBtn}
        </div>
        `;
    });

    container.innerHTML = output;
}

// ===================== AUTO LOAD =====================
if (document.getElementById("propertyList")) {
    displayProperties(properties);
}

// ===================== SEARCH =====================
const filterInput = document.getElementById("filter");

if (filterInput) {
    filterInput.addEventListener("keyup", function () {
        let value = this.value.toLowerCase();

        let filtered = properties.filter(p =>
            p.location.toLowerCase().includes(value)
        );

        displayProperties(filtered);
    });
}

// ===================== REGISTER =====================
function registerUser(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("regEmail").value.trim();
    let password = document.getElementById("regPassword").value.trim();
    let role = document.getElementById("regRole").value;

    if (!name || !email || !password) {
        alert("Please fill all fields!");
        return;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters");
        return;
    }

    if (localStorage.getItem(email)) {
        alert("User already exists!");
        return;
    }

    let user = { name, email, password, role };

    localStorage.setItem(email, JSON.stringify(user));

    alert("Registered Successfully!");
    window.location.href = "login.html";
}

// ===================== LOGIN =====================
function loginUser(e) {
    e.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let role = document.getElementById("role").value;

    let storedUser = JSON.parse(localStorage.getItem(email));

    if (!storedUser) {
        alert("User not found!");
        return;
    }

    if (storedUser.password !== password) {
        alert("Incorrect password!");
        return;
    }

    if (storedUser.role !== role) {
        alert("Wrong role selected!");
        return;
    }

    localStorage.setItem(USER_KEY, JSON.stringify(storedUser));

    alert("Login Successful!");

    window.location.href = (role === "broker") ? "listings.html" : "home.html";
}

// ===================== AUTH CHECK =====================
function checkAuth() {
    let user = localStorage.getItem(USER_KEY);

    if (!user) {
        alert("Please login first!");
        window.location.href = "login.html";
    }
}

// ===================== LOGOUT =====================
function logout() {
    localStorage.removeItem(USER_KEY);
    window.location.href = "login.html";
}

// ===================== SHOW USER =====================
function showUser() {
    let user = JSON.parse(localStorage.getItem(USER_KEY));

    if (!user) return;

    let userInfo = document.getElementById("userInfo");
    if (userInfo) {
        userInfo.innerText = "Welcome, " + user.name;
    }

    // Hide Add Property for CLIENT
    if (user.role === "client") {
        let addSection = document.querySelector(".add-property");
        if (addSection) addSection.style.display = "none";
    }
}

// ===================== ADD PROPERTY =====================
function addProperty(e) {
    e.preventDefault();

    let user = JSON.parse(localStorage.getItem(USER_KEY));

    // Only broker allowed
    if (!user || user.role !== "broker") {
        alert("Only brokers can add properties!");
        return;
    }

    let name = document.getElementById("pname").value;
    let location = document.getElementById("plocation").value;
    let price = document.getElementById("pprice").value;
    let image = document.getElementById("pimage").value;

    if (!name || !location || !price || !image) {
        alert("Fill all fields!");
        return;
    }

    let newProperty = { name, location, price, image };

    properties.push(newProperty);

    localStorage.setItem(PROPERTY_KEY, JSON.stringify(properties));

    alert("Property Added!");
    displayProperties(properties);
}

// ===================== DELETE PROPERTY =====================
function deleteProperty(index) {
    let user = JSON.parse(localStorage.getItem(USER_KEY));

    if (!user || user.role !== "broker") {
        alert("Only brokers can delete properties!");
        return;
    }

    properties.splice(index, 1);
    localStorage.setItem(PROPERTY_KEY, JSON.stringify(properties));
    displayProperties(properties);
}

// ================= CONTACT FORM =================

function submitContact(e) {

    e.preventDefault();

    let name =
        document.getElementById("cname").value;

    let email =
        document.getElementById("cemail").value;

    let message =
        document.getElementById("cmessage").value;

    // Load old messages
    let contacts =
        JSON.parse(localStorage.getItem("contacts"))
        || [];

    // New message object
    let newMessage = {
        name: name,
        email: email,
        message: message,
        date: new Date().toLocaleString()
    };

    // Add message
    contacts.push(newMessage);

    // Save back
    localStorage.setItem(
        "contacts",
        JSON.stringify(contacts)
    );

    alert("Message sent successfully!");

    // Clear form
    e.target.reset();
}