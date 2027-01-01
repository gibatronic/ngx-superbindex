exports.getActiveElementText = (page) => {
    return page.evaluate(() => {
        return document.activeElement.textContent
    })
}

exports.getExpectedList = () => {
    return [{
        // 0
        highlighted: false,
        name: 'phasellus',
        type: 'directory'
    }, {
        // 1
        highlighted: false,
        name: 'fusce',
        type: 'directory'
    }, {
        // 2
        highlighted: false,
        name: 'orci',
        type: 'directory'
    }, {
        // 3
        highlighted: false,
        name: 'sed',
        type: 'file'
    }, {
        // 4
        highlighted: false,
        name: 'etiam',
        type: 'file'
    }, {
        // 5
        highlighted: false,
        name: 'pellentesque',
        type: 'file'
    }, {
        // 6
        highlighted: false,
        name: '<i>amet</i>',
        type: 'file'
    }, {
        // 7
        highlighted: false,
        name: 'javascript:0 #1?é 100%25',
        type: 'file'
    }]
}

exports.getFilteredNames = (page) => {
    return page.$$eval('.asset-item--filtered[aria-hidden="true"]', (items) => {
        return items.map((item) => item.textContent)
    })
}

exports.getResultList = (page) => {
    return page.$$eval('.asset-item', (items) => {
        return items.map((item) => ({
            highlighted: item.querySelector('.asset-mark') !== null,
            name: item.textContent,
            type: item.classList.contains('asset-item--directory') ? 'directory' : 'file'
        }))
    })
}
