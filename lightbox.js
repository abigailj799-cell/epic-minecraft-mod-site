/* Lightbox! */
const lightbox = document.createElement('div')
lightbox.id = 'lightbox'
document.body.appendChild(lightbox)

const images = document.querySelectorAll('.gallery1 img, .gallery0 img')

let index = 0

const lightboxImg = document.createElement('img')
lightbox.appendChild(lightboxImg)

const prev = document.createElement('button')
prev.textContent = "⮜"
prev.className = "lb-prev"

const next = document.createElement('button')
next.textContent = "⮞"
next.className = "lb-next"

lightbox.appendChild(prev)
lightbox.appendChild(next)

function showImage(i){
  index = (i + images.length) % images.length
  lightboxImg.src = images[index].src
  lightbox.classList.add('active')
}

images.forEach((image,i) => {
  image.addEventListener('click', () => {
    showImage(i) 
  })
})

prev.addEventListener('click', e => {
  e.stopPropagation()
  showImage(index - 1)
})

next.addEventListener('click', e => {
  e.stopPropagation()
  showImage(index + 1)
})

lightbox.addEventListener('click', e => {
  if (e.target !== lightbox) return

  lightbox.style.opacity = "0"

  setTimeout(() => {
    lightbox.classList.remove('active')
    lightbox.style.opacity = ""
  }, 300)
})