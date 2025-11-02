const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const resultsDiv = document.getElementById('results');


let allMeals = [];

searchBtn.addEventListener('click' , handleSearch);
searchInput.addEventListener('input' , handleLiveSearch)


async function handleSearch(){
    const query = searchInput.value.trim();
    if(query){
        await fetchMeals(query);
    }
}
async function fetchMeals(query) {
    try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
        const data = await res.json();
        console.log(data)
     
    } catch (error) {
        console.log("Error fetching meals:", error);
    }
}
