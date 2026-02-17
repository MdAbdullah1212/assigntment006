// Load All plants for details
const loadAllPlants = () => {
    fetch(`https://openapi.programming-hero.com/api/plants`)
        .then(res => res.json())
        .then(plant => {
            removeActiveBtn()
            displyAllCategories(plant.plants)
        })
}
// tree details with Clik Button
const loadTreeDetail = (id) => {
    fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
        .then(res => res.json())
        .then(jdata => displyTreeDetails(jdata.plants))
}
// tree details in card with show modal
const displyTreeDetails = (plant) => {
    // console.log(trees)
    const treeDetails = document.getElementById('treeDetailsContainer');
    treeDetails.innerHTML = `
        <img class="bg-gray-700 max-h-55 rounded-sm w-full" src="${plant.image}" alt="">
        <h2 class="text-md font-semibold">${plant.name}</h2>
        <p class="text-gray-400 text-sm">${plant.description}</p>
        <p>৳${plant.price}</p>             
    `;
    document.getElementById('tree_modal').showModal();
}
//Display all cards in startin time
const displyAllCategories = (plants) => {
    const plantsContainer = document.getElementById('plants-container');
    plantsContainer.innerHTML = ' ';
    plants.forEach(plant => {
        // console.log(plant)
        const plntsCard = document.createElement('div');
        plntsCard.innerHTML = `
            <div class="bg-white shadow-lg p-2 rounded-lg space-y-3">
                    <figure><img class="bg-gray-700 max-h-55 rounded-sm w-full" src="${plant.image}" alt=""></figure>
                    <h2 class="text-md font-semibold">${plant.name}</h2>
                    <p class="text-gray-400 text-sm">${plant.description}</p>
                    <div class="flex justify-between items-center text-sm font-semibold">
                        <button onclick="loadTreeDetail(${plant.id})" class="btn text-[#15803D] bg-sky-100 hover:bg-sky-200">${plant.category}</button>
                        <p>৳${plant.price}</p>
                    </div>
                    <button onclick="addBuyButton('${plant.name}', '${plant.price}')" class="btn w-full bg-[#15803D] text-white hover:text-slate-200 rounded-full">Add to Cart</button>
                 </div>
        `;
        plantsContainer.appendChild(plntsCard)
        // console.log(plant)
    })
}
// Loaded all plants categtries api
loadAllPlants()
const loadCategories = () => {
    fetch('https://openapi.programming-hero.com/api/categories')
        .then(res => res.json())
        .then(json => displyCategories(json.categories))
}
// Loaded one by one plant with api
const loadPlantsCategories = async (id) => {
    const url = `https://openapi.programming-hero.com/api/category/${id}`;
    // console.log(url)
    fetch(url)
        .then(res => res.json())
        .then(category => {
            removeActiveBtn();
            const click = document.getElementById(`active-btn-${id}`)
            click.classList.add('active')
            diplyPlantsCategory(category.plants)
        })
}
//category list active and remove function 
const removeActiveBtn = () => {
    const removeActive = document.querySelectorAll('.active-remove')
    removeActive.forEach(btn => btn.classList.remove('active'))
}
// add card to buy
let addCardArray = [];
let totalPrice = 0;
const addBuyButton = (treeName, treePrice) => {
    const priceNumber = parseFloat(treePrice)
    addCardArray.push({ name: treeName, price: priceNumber });
    totalPrice += priceNumber;

    const addToCard = document.getElementById('add-for-buy');
    const buyerCard = document.createElement('div');
    buyerCard.classList.add('card-row');
    buyerCard.innerHTML = `
      <div class="flex justify-between items-center bg-[#F0FDF4] shadow-sm" >
         <div class="p-2 space-y-3">
            <h2 class="text-md font-semibold">${treeName}</h2>
            <p class="text-gray-400 text-sm">৳${treePrice} x 1</p>
         </div>
         <span onclick="removeCardItem(this, ${priceNumber})" class="btn bg-red-50 hover:bg-red-200"><i class="fa-regular fa-circle-xmark"></i></span>
      </div>
   `;
    addToCard.appendChild(buyerCard);
    upDatePrice();
}
// buyer card item remove
const removeCardItem = (el, price) => {
    const cardRow = el.closest('.card-row');
    cardRow.remove();
    totalPrice -= price;
    upDatePrice();
    // console.log('remove price')
}
// update price add and remove
const upDatePrice = () => {
    const totalAmount = document.getElementById('total-price');
    totalAmount.innerText = totalPrice.toFixed(2);
}
// addBuyButton('Name', 20)

// display container cards one by one showing when click category list item
const diplyPlantsCategory = (plants) => {
    const plantsContainer = document.getElementById('plants-container');
    plantsContainer.innerHTML = ' ';
    plants.forEach(plant => {
        // console.log(plant)
        const plntsCard = document.createElement('div');
        plntsCard.innerHTML = `
            <div class="bg-white shadow-lg p-2 rounded-lg space-y-3">
                    <figure><img class="bg-gray-700 max-h-55 rounded-sm w-full" src="${plant.image}" alt=""></figure>
                    <h2 class="text-md font-semibold">${plant.name}</h2>
                    <p class="text-gray-400 text-sm">${plant.description}</p>
                    <div class="flex justify-between items-center text-sm font-semibold">
                        <button onclick="loadTreeDetail(${plant.id})" class="btn text-[#15803D] bg-sky-100 hover:bg-sky-200">${plant.category}</button>
                        <p>৳${plant.price}</p>
                    </div>
                    <button onclick="addBuyButton('${plant.name}', '${plant.price}')" class="btn w-full bg-[#15803D] text-white hover:text-slate-200 rounded-full">Add to Cart</button>
                 </div>
        `;
        plantsContainer.appendChild(plntsCard)
        // console.log(plant)
    })
}
// display category list items buttons
const displyCategories = (categories) => {
    const categoryContainer = document.getElementById('category-container');
    categoryContainer.innerHTML = '';
    for (let category of categories) {
        const categoryBtn = document.createElement('div')
        categoryBtn.innerHTML = `
            <button id="active-btn-${category.id}" onclick="loadPlantsCategories(${category.id})" href="" class="active-remove p-5 text-gray-600 hover:text-gray-900 text-md font-semibold btn w-full justify-start">${category.category_name}</button>
        `;
        // console.log(category)
        categoryContainer.appendChild(categoryBtn)
    }
}
loadCategories()