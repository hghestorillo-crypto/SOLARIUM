
const exploreBtn = document.querySelector('.hero__article-btn-primary')
const dropsBtn = document.querySelector('.hero__article-btn-secondary')

const modalOverlay = document.querySelector('.modal__overlay')
const modal = document.querySelector('.modal')
const modalClose = document.querySelector('.modal__close')

function handleOpenModal() {
    modalOverlay.classList.add('opened')
    modal.classList.add('opened')
}

function handleCloseModal() {
    modalOverlay.classList.remove('opened')
    modal.classList.remove('opened')
}

exploreBtn.addEventListener('click', handleOpenModal)
dropsBtn.addEventListener('click', handleOpenModal)

modalClose.addEventListener('click', handleCloseModal)

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        handleCloseModal()
    }
})
