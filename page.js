const dialog = document.querySelector('dialog')
document.querySelector('#login').onclick = () => dialog.showModal()
dialog.onclick = event => {
  if (event.target === dialog && !dialog.matches(':hover')) dialog.close()
}

const translations = document.querySelectorAll('[data-en]')
for (const element of translations) element.dataset.ms = element.textContent

const languages = document.querySelectorAll('.languages button')
for (const button of languages) {
  button.onclick = () => {
    document.documentElement.lang = button.lang
    for (const item of languages) item.setAttribute('aria-pressed', item === button)
    for (const element of translations) element.textContent = element.dataset[button.lang]
    document.querySelector('.close').ariaLabel = button.lang === 'ms' ? 'Tutup' : 'Close'
  }
}

languages[1].click()

const waves = document.querySelector('.waves')
for (let i = 0; i < 32; i++) {
  const line = document.createElementNS(waves.namespaceURI, 'path')
  line.setAttribute('d', `M0 ${30+i*7} C380 ${310-i*9} 410 370 720 270 S1160 ${360-i*11} 1440 ${12+i*7}`)
  waves.append(line)
}

const loginDropdown = document.querySelector('.nav-login')
document.addEventListener('click', event => {
  if (!loginDropdown.contains(event.target)) loginDropdown.open = false
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && loginDropdown.open) {
    loginDropdown.open = false
    loginDropdown.querySelector('summary').focus()
  }
})
