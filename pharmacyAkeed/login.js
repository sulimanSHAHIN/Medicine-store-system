console.log('admin1@gmail.com')


console.log("DONE");
//this is for login.html
const registerForm = document.querySelector('#Login');

registerForm.addEventListener('click', (event) => {

event.preventDefault();
const username = document.querySelector('#Username').value;
const password = document.querySelector('#Password').value;

    const data = {
    username,
    password
    };
    fetch('http://127.0.0.1:8000/api/login', {
    method: 'POST',
    headers: {
        'Content-Type':'application/json'
        ,"Accept":'application/json'
    },
    body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
    console.log(data);
      // Handle the response from the API
    if (data.user.role=="admin") {
              // Save the token in local storage
              
    localStorage.setItem('token', data.token);
        // Redirect the user to the next page
        window.location.href = 'dashboard.html';
    }else if (data.user.role!="admin") {
        localStorage.setItem('token', data.token);
        // Redirect the user to the next page
        window.location.href = 'userCategory.html';
    }
    else {
        swal(data.message)
        .then((value) => {
           
        });
    }
    })
    .catch(error => {
    console.error(error);
      // Handle any errors that occur during the API request
    });
}
);