
function sendMail() {
    var params = {
        name: document.getElementById("name").value,
        email_id: document.getElementById("email").value,
        message: document.getElementById("message").value
    }

    emailjs.send("service_zbhi81r", "template_ymlx2bh", params)
        .then(function(response) {
            alert('Email sent successfully!');
            console.log('SUCCESS!', response);
        }, function(error) {
            alert('There was an issue sending the email. Please try again later.');
            console.log('FAILED...', error);
        });
}
