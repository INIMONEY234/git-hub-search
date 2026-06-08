// 1. Fixed the missing protocol colon and added a trailing slash
let api = "https://api.github.com/users/"; 

// 2. Setup Axios script injection safely
let fetchScript = document.createElement('script');
// Fixed the trailing template literal glitch (%60)
fetchScript.src = "https://cdnjs.cloudflare.com/ajax/libs/axios/0.21.0/axios.min.js";
// Fixed "ha512" to "sha512"
fetchScript.integrity = "sha512-DZqqY3PiOvTP9HkjIWgjO6ouCbq+dxqWoJZ/Q+zPYNHmlnI2dQnbJ5bxAHpAMw+LXRm4D72EIRXzvcHQtE8/VQ==";
fetchScript.crossOrigin = "anonymous";
document.head.appendChild(fetchScript);

// 3. DOM Elements (Fixed the space in let inputBox)
let main = document.getElementById("main");
let inputForm = document.getElementById("userInput");
let inputBox = document.getElementById("inputBox");

// 4. API Functions
const userGetFunction = (name) => {
    axios(api + name)
        .then((response) => {
            userCard(response.data);
            repoGetFunction(name);
        })
        .catch((err) => {
            // Safe check in case err.response is undefined
            if (err.response && err.response.status === 404) {
                errorFunction("No profile with this username");
            } else {
                errorFunction("Something went wrong");
            }
        });
};

const repoGetFunction = (name) => {
    axios(api + name + "/repos?sort=created")
        .then((response) => {
            repoCardFunction(response.data);
        })
        .catch((err) => {
            errorFunction("Problem fetching repos");
        });
};

// 5. UI Rendering Functions
const userCard = (user) => {
    let id = user.name || user.login;
    let info = user.bio ? `<p>${user.bio}</p>` : "";

    // Fixed HTML layout structural divs
    let cardElement = `
    <div class="card">
        <div>
            <img src="${user.avatar_url}" alt="${id}" class="avatar">
        </div>
        <div class="user-info">
            <h2>${id}</h2>
            ${info}
            <ul>
                <li>${user.followers} <strong>Followers</strong></li>
                <li>${user.following} <strong>Following</strong></li>
                <li>${user.public_repos} <strong>Repos</strong></li>
            </ul>
            <div id="repos"></div>
        </div>
    </div>`;
    
    main.innerHTML = cardElement;
};

const errorFunction = (error) => {
    let cardHTML = `
    <div class="card">
        <h1>${error}</h1>
    </div>`;
    main.innerHTML = cardHTML;
};

const repoCardFunction = (repos) => {
    let reposElement = document.getElementById("repos");
    // Clear previous repos if any exist
    reposElement.innerHTML = ""; 
    
    for (let i = 0; i < 5 && i < repos.length; i++) {
        let repo = repos[i];
        let repoEl = document.createElement("a");
        repoEl.classList.add("repo");
        repoEl.href = repo.html_url;
        repoEl.target = "_blank";
        repoEl.innerText = repo.name;
        reposElement.appendChild(repoEl);
    }
};

// 6. Event Listener
inputForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let user = inputBox.value.trim(); // Added trim() to avoid accidental spaces
    if (user) {
        userGetFunction(user);
        inputBox.value = "";
    }
});