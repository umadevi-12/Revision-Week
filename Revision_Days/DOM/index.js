const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const resultsDiv = document.getElementById('results');
const paginationDiv = document.getElementById('pagination')
const  sortSelect   = document.getElementById('sortSelect')


let allMeals = [];
let currentPage = [];
let itemsperPage = 6;

searchBtn.addEventListener('click',handleSearch)
searchInput.addEventListener('input' , debounce(handleLiveSearch,1000));
sortSelect.addEventListener('change' , handleSort)


async function handleSearch(){
    const query = searchInput.value.trim();
    if(query){
        await fetchMeals(query);
    }
}

async function handleLiveSearch() {
    const query = searchInput.value.trim();
    if(query.length > 2){
        await fetchMeals(query)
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


function createPagination(text , clickHanlder){
    const button = document.createElement("button");
    button.textContent = text;
    button.addEventListener('click' , clickHanlder);
    return button;

    function applySorting(){
        const sortValue = sortSelect.value;
        if(sortValue === 'az'){
            allMeals.sort((a,b) => a.strMeal.localeCompare(b.strMeal));
        }
        else if(sortValue === 'za'){
            allMeals.sort((a,b) => b.strMeal.localeCompare(a.strMeal))
        }
    }
}

function debounce(func, delay){
    let timeout;
    return function(...args){
        clearTimeout(timeout);
        timeout = setTimeout(() =>{
            func.apply(this,page);
        },delay)
    }
};

function logResize(){
    const width = window.innerWidth;
    const height = window.innerHeight;
    console.log(`Resized widthL ${width}  Height :${height}`)
}

window.addEventListener("resize" ,debounce(logResize,100))

