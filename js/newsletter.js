function subscribeUser(){

    let email = document.getElementById("subscriberEmail").value;

    if(email==""){

        document.getElementById("subscribeMsg").innerHTML =
        "कृपया Email टाका";

    }
    else{

        document.getElementById("subscribeMsg").innerHTML =
        "✅ Successfully Subscribed";

    }

}