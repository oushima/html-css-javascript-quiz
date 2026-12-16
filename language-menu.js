export function languageMenu(trigger, onSelect) {
  const menu = document.getElementById(trigger.getAttribute('aria-controls'))
  const options = [...menu.querySelectorAll('button')]
  const group = trigger.parentElement

  function update(label, shortName) {
    menu.setAttribute('aria-label', label)
    trigger.querySelector('span').textContent = shortName
    for (const option of options) {
      const current = option.value === trigger.value
      option.setAttribute('aria-checked', String(current))
      if (current) trigger.setAttribute('aria-label', [label, shortName, option.textContent].join(', '))
    }
  }

  function open(option = options.find(item => item.value === trigger.value)) {
    menu.inert = false
    trigger.setAttribute('aria-expanded', 'true')
    option.focus({ preventScroll: true })
  }

  function close(restoreFocus = false) {
    if (menu.inert) return
    trigger.setAttribute('aria-expanded', 'false')
    if (restoreFocus) trigger.focus({ preventScroll: true })
    menu.inert = true
  }

  trigger.addEventListener('click', () => menu.inert ? open() : close(true))
  menu.addEventListener('click', event => {
    const option = event.target.closest('button')
    if (!option) return
    close(true)
    if (trigger.value === option.value) return
    trigger.value = option.value
    onSelect(option.value)
  })

  group.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return
    const index = options.indexOf(event.target)
    const last = options.length - 1
    switch (event.key) {
      case 'Tab':
        close(true)
        return
      case 'Escape':
        close(true)
        break
      case 'ArrowDown':
      case 'Home':
        open(options[event.key === 'Home' || index === last ? 0 : index + 1])
        break
      case 'ArrowUp':
      case 'End':
        open(options[event.key === 'End' || index <= 0 ? last : index - 1])
        break
      default: {
        if (menu.inert || event.key.length !== 1 || event.key === ' ') return
        const match = options.find(item => item.textContent.toLowerCase().startsWith(event.key.toLowerCase()))
        if (match) match.focus()
      }
    }
    event.preventDefault()
  })

  function dismiss(event) {
    if (!menu.inert && !group.contains(event.target)) close()
  }
  document.addEventListener('pointerdown', dismiss)
  document.addEventListener('focusin', dismiss)
  return update
}
