console.log('admin1@gmail.com')


console.log("DONE");
//this is for login.html
const registerForm = document.querySelector('#register');

registerForm.addEventListener('click', (event) => {
print ("working");
event.preventDefault();
const email = document.querySelector('#email').value;
const username = document.querySelector('#username').value;
const password = document.querySelector('#password').value;
const password_confirmation = document.querySelector('#password').value;

    const data = {
    email,
    username,
    password,
    password_confirmation
    };
    fetch('http://127.0.0.1:8000/api/register', {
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
    if (data.message =="Verification code sent to your email.") {
        swal(data.message)
        
        localStorage.setItem('email',email);
        window.location.href = 'verify.html';
    
    }
    else{
        alert(data.message);

    }
    //           // Save the token in local storage
              
    // localStorage.setItem('token', data.token);
    //     // Redirect the user to the next page
    //     window.location.href = 'dashboard.html';
    // }else if (data.user.role=="user") {
    //     localStorage.setItem('token', data.token);
    //     // Redirect the user to the next page
    //     window.location.href = 'userCategory.html';
    // }
    // else {
    //     swal(data.message)
    //     .then((value) => {
           
    //     });
    // }
    })
    .catch(error => {
    console.error(error);
      // Handle any errors that occur during the API request
    });
}
);