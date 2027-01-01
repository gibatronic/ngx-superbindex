import CustomElement from './custom-element'

export default class AssetLink extends CustomElement(HTMLAnchorElement) {
    static tagName = 'asset-link'
    static tagType = 'a'

    highlighted = false

    highlight(highlightedGraphemes) {
        const escapedGraphemes = highlightedGraphemes.replace(/[\\^$.*+?()[\]{}|/]/g, '\\$&')
        const regExp = new RegExp(`^(${escapedGraphemes})`, 'iu')

        this.highlighted = highlightedGraphemes !== '' && regExp.test(this.name)

        if (this.highlighted) {
            const [match] = this.name.match(regExp)
            const mark = document.createElement('mark')

            mark.className = 'asset-mark'
            mark.textContent = match

            this.replaceChildren(mark, this.name.slice(match.length))
        } else {
            this.textContent = this.name
        }

        this.classList.toggle('asset-link--highlighted', this.highlighted)
    }

    get name() {
        return this.dataset.name
    }

    get type() {
        if (this.classList.contains('asset-link--directory')) {
            return 'directory'
        }

        if (this.classList.contains('asset-link--file')) {
            return 'file'
        }

        return ''
    }
}
