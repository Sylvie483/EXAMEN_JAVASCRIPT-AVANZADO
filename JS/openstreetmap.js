   //*****Iconos de ruta******//
   let inicio = L.icon ({
      iconUrl:'../ASSETS/Gallery/iconCar.png',
      iconSize:[52,52],
      iconAnchor: [26,51],
      popupAnchor: [-3,-70] 
   })
    let final = L.icon ({
      iconUrl:'../ASSETS/Gallery/icon-arc-de-triomphe.png',
      iconSize:[52,52],
      iconAnchor: [26,51],
      popupAnchor: [-3,-70] 
   })
   //***** ruta con funciones y variables*****//
   let options = {
      enableHightAccurac : true,
      timeout : 5000,
      maximunAge: 0
   }
   if (navigator.geolocation){
      navigator.geolocation.getCurrentPosition (sucess, error, options);
   }else{
      alert ("geolocalización no disponible")
   }

   function sucess (position){
      let latitude = position.coords.latitude;
      let longitude = position.coords.longitude;
      let map = L.map ('map', {
         center: [latitude, longitude],
         zoom: 19,
   })
   L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> Merveille Travel'}).addTo(map)
   
   let ruta = L.Routing.control ({
      waypoints: [
         L.latLng (latitude, longitude),
         L.latLng(48.869736, 2.326511)
      ],
      language: 'es',
      createMarker: function (i, wp, nWps){
         switch (i){
            case 0 :
               return L.marker (wp.latLng,{icon:inicio, draggable : true}).bindPopup("inicio");
               case nWps -1:
               return L.marker (wp.latLng,{icon:final, draggable : true}).bindPopup("final");  
         }
      }
   }).addTo (map);
}
function error (){
   let map = L.map ('map', {
         center: [48.869736, 2.326511],
         zoom: 19,
   })
   L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> Merveille Travel'}).addTo(map)
   
}