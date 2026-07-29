
function submitRequest(){


alert(
"Emergency blood request submitted successfully!"
);


}



function openLogin(){


alert(
"Login page coming soon!"
);


}




let buttons=document.querySelectorAll(".donor-card button");


buttons.forEach(function(btn){


btn.onclick=function(){


alert(
"Donor contact request sent!"
);


}


});
