async function fetchUserData() {
    try {
        console.log("Starting to fetch User data");

        // GET METHOD
        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        if (!response.ok) {
            throw new Error(`HTTP error! ${response.status}`);
        }

        const data = await response.json();

        console.log(data);

    } catch (error) {
        console.log("Error cant fetch user data");
    }
}

fetchUserData();    