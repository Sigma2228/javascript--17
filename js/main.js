const list = document.getElementById('list')
const btn = document.getElementById('btn')

const PHOTOS_PER_PAGE = 3
let totalPages = 0


function getData(pageNumber) {
const url = `https://pixabay.com/api/?key=51134375-6e617b8e8ffaae343eafd99e4&per_page=${PHOTOS_PER_PAGE}&page=${pageNumber}&editors_choice=true`

fetch(url).then((value) => value.json()).then((value) => renderData(value))
}
 
function renderData(arr) {
    const obj = arr.hits
    const markUp = obj.map(el => `<li><img src="${el.webformatURL}"/></li>`).join('')
    list.insertAdjacentHTML("beforeend", markUp)

   const images = list.querySelectorAll('img')
  images.forEach(img => {
    setTimeout(() => {
      img.classList.add('show')
    }, 10)
  })
}



btn.addEventListener('click' ,() => {
totalPages += 1

getData(totalPages)
})