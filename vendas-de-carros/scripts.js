// ========== CAROUSEL CONTROL ==========
let active = 0
let nextButton = document.getElementById('next')
let prevButton = document.getElementById('prev')
let items = document.querySelectorAll('.list .item')
let dots = document.querySelectorAll('.indicators ul li')
let numberItem = document.querySelector('.indicators .number')

console.log('NextButton:', nextButton)
console.log('PrevButton:', prevButton)
console.log('Items encontrados:', items.length)
console.log('Dots encontrados:', dots.length)

// Atualizar carousel
function updateCarousel() {
    // Remover todas as classes .active
    items.forEach(item => item.classList.remove('active'))
    dots.forEach(dot => dot.classList.remove('active'))
    
    // Adicionar .active ao item e dot corretos
    items[active].classList.add('active')
    dots[active].classList.add('active')
    
    // Atualizar número (01, 02, 03)
    numberItem.textContent = String(active + 1).padStart(2, '0')
    console.log('Item ativo:', active)
}

// Botão NEXT
nextButton.addEventListener('click', () => {
    active = active + 1 >= items.length ? 0 : active + 1
    updateCarousel()
    console.log('Próximo clicado')
})

// Botão PREV
prevButton.addEventListener('click', () => {
    active = active - 1 < 0 ? items.length - 1 : active - 1
    updateCarousel()
    console.log('Anterior clicado')
})

// Inicializar no primeiro item
updateCarousel()
