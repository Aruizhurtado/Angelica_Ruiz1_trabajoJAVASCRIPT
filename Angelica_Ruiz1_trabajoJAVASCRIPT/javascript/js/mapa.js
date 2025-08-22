
let options = {
    enableHighAccuracy: true,
    timeout: 5000,
    maximumAge: 0
}

if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(success, error, options)
 }else{
    alert("los servicios de geolocalización no están disponibles en tu navegador.");
}

function success(position){
    let latitude = position.coords.latitude;
    let longitude = position.coords.longitude;

     let map = L.map('map',{
        center: [latitude, longitude],
        zoom: 19
})

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {attribution: 'openstreetmap contributors'}).addTo(map);

    L.Routing.control({
    waypoints: [
        L.latLng(latitude, longitude),
        L.latLng(40.417731, -3.703704)
    ],

    language: 'es',

    }).addTo(map);

}

function error(){
    alert("No se pudo obtener la ubicación actual.");
}



