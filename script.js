const button = document.getElementById("searchBtn");
const profile = document.getElementById("profile");

button.addEventListener("click", getProfile);

async function getProfile(){

    const username = document.getElementById("username").value.trim();

    if(username === ""){
        alert("Please Enter Username");
        return;
    }

    profile.innerHTML = "<h3>Loading...</h3>";

    try{

        const response = await fetch(`https://api.github.com/users/${username}`);

        if(!response.ok){
            throw new Error("User Not Found");
        }

        const data = await response.json();

        profile.innerHTML = `
            <img src="${data.avatar_url}" alt="Profile Image">

            <h2>${data.name || data.login}</h2>

            <p>${data.bio ?? "No Bio Available"}</p>

            <p><strong>Followers:</strong> ${data.followers}</p>

            <p><strong>Following:</strong> ${data.following}</p>

            <p><strong>Repositories:</strong> ${data.public_repos}</p>

            <p><strong>Location:</strong> ${data.location ?? "Not Available"}</p>

            <p><strong>Company:</strong> ${data.company ?? "Not Available"}</p>

            <a href="${data.html_url}" target="_blank">
                View Profile
            </a>
        `;

        console.log(data);

    }

    catch(error){

        profile.innerHTML = `
            <h2>User Not Found</h2>
        `;

    }

}