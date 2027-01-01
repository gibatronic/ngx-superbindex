const links = document.querySelectorAll('.asset-link')

let search = ''

function highlight(link) {
    const { name } = link.dataset
    const match = name.slice(0, search.length)
    const highlighted = search !== '' && match.toLowerCase() === search.toLowerCase()
    const filtered = search !== '' && !highlighted
    const item = link.parentElement

    if (highlighted) {
        const mark = document.createElement('mark')

        mark.className = 'asset-mark'
        mark.textContent = match

        link.replaceChildren(mark, name.slice(match.length))
    } else {
        link.textContent = name
    }

    item.ariaHidden = filtered ? 'true' : null
    item.classList.toggle('asset-item--filtered', filtered)

    return highlighted
}

function update(newSearch) {
    search = newSearch

    const [firstMatch] = Array.from(links).filter(highlight)

    if (firstMatch !== undefined) {
        firstMatch.focus()
        firstMatch.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest'
        })
    } else if (search !== '') {
        update('')
    }
}

document.addEventListener('keydown', ({ ctrlKey, key, metaKey, repeat }) => {
    if (ctrlKey || metaKey || repeat) {
        return
    }

    if (key === 'Escape') {
        update('')
    } else if (key.length === 1) {
        update(search + key)
    }
})
