let map;

function intiMap(){
    map  = new google.maps.Map(document.getElementById('map'),{
        cetner:{lat:20.5937 , lng: 78.9839},
         zoom :4,
    })
}

function ShowMap(lat,lng){
    map.setCenter({lat , lng:lon});
    new google.maps.markets({postions:{lat ,lng:lon} , map:map});
}

async function getWeather(let,lon){
    let api = '';
    let res = await fetch(api)
    let data = await res.json();

    document.getElementById('city').innerText = data.name;
    
}