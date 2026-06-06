// =========================
// LOGIN PAGE
// =========================

const loginBtn = document.getElementById("loginBtn");

if (loginBtn) {

    loginBtn.addEventListener("click", function () {

        const email =
            document.getElementById("email").value.trim();

        const password =
            document.getElementById("password").value.trim();

        if (email === "" || password === "") {

            alert("Please fill all fields");
            return;

        }

        localStorage.setItem("userEmail", email);

        window.location.href = "dashboard.html";

    });

}


// =========================
// DASHBOARD
// =========================

const addContractBtn =
    document.getElementById("addContractBtn");

if (addContractBtn) {

    loadContracts();

    addContractBtn.addEventListener(
        "click",
        addContract
    );

}


// =========================
// ADD CONTRACT
// =========================

function addContract() {

    const contractName =
        document.getElementById("contractName")
        .value
        .trim();

    const contractDate =
        document.getElementById("contractDate")
        .value;

    if (contractName === "") {

        alert("Please enter contract name");
        return;

    }

    const contracts =
        JSON.parse(
            localStorage.getItem("contracts")
        ) || [];

    contracts.push({

        name: contractName,
        date: contractDate

    });

    localStorage.setItem(
        "contracts",
        JSON.stringify(contracts)
    );

    document.getElementById(
        "contractName"
    ).value = "";

    document.getElementById(
        "contractDate"
    ).value = "";

    loadContracts();

}


// =========================
// LOAD CONTRACTS
// =========================

function loadContracts() {

    const contractList =
        document.getElementById("contractList");

    const totalContracts =
        document.getElementById("totalContracts");

    if (!contractList) return;

    const contracts =
        JSON.parse(
            localStorage.getItem("contracts")
        ) || [];

    const searchBox =
        document.getElementById("searchContract");

    const searchText =
        searchBox
            ? searchBox.value.toLowerCase()
            : "";

    contractList.innerHTML = "";

    contracts.forEach(function (
        contract,
        index
    ) {

        if (
            contract.name
            .toLowerCase()
            .includes(searchText)
        ) {

            contractList.innerHTML += `

                <div class="contract-item">

                    <div>

                        <strong>
                            ${contract.name}
                        </strong>

                        <br>

                        <small>
                            ${contract.date}
                        </small>

                    </div>

                    <button
                    onclick="deleteContract(${index})">

                    Delete

                    </button>

                </div>

            `;

        }

    });

    if (totalContracts) {

        totalContracts.textContent =
            contracts.length;

    }

}


// =========================
// DELETE CONTRACT
// =========================

function deleteContract(index) {

    const contracts =
        JSON.parse(
            localStorage.getItem("contracts")
        ) || [];

    contracts.splice(index, 1);

    localStorage.setItem(
        "contracts",
        JSON.stringify(contracts)
    );

    loadContracts();

}


// =========================
// SEARCH
// =========================

const searchInput =
    document.getElementById(
        "searchContract"
    );

if (searchInput) {

    searchInput.addEventListener(
        "input",
        loadContracts
    );

}


// =========================
// DARK MODE
// =========================

const darkModeBtn =
    document.getElementById(
        "darkModeBtn"
    );

if (darkModeBtn) {

    darkModeBtn.addEventListener(
        "click",
        function () {

            document.body.classList.toggle(
                "dark-theme"
            );

        }
    );

}


// =========================
// LOGOUT
// =========================

const logoutBtn =
    document.getElementById(
        "logoutBtn"
    );

if (logoutBtn) {

    logoutBtn.addEventListener(
        "click",
        function () {

            localStorage.removeItem(
                "userEmail"
            );

            window.location.href =
                "index.html";

        }
    );

}


// =========================
// JQUERY EFFECTS
// =========================

$(document).ready(function () {

    $(".card").hide();

    $(".card").fadeIn(1000);

});

const welcomeUser =
document.getElementById("welcomeUser");

if(welcomeUser){

    const user =
    localStorage.getItem("userEmail");

    welcomeUser.textContent =
    `Welcome, ${user}`;

}

const contractCategory =
document.getElementById(
"contractCategory"
).value;

let status =
"Active";