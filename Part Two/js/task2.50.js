const jsonUrl = 'https://javascriptfoundationcourse.com/paintings.json'

let paintingsData = []

const controlsDiv = document.createElement('div')
controlsDiv.style.marginBottom = '20px'

const sortAscButton = document.createElement('button')
sortAscButton.textContent = 'Sort: Oldest to Newest'
sortAscButton.style.marginRight = '10px'

const sortDescButton = document.createElement('button')
sortDescButton.textContent = 'Sort: Newest to Oldest'

controlsDiv.append(sortAscButton, sortDescButton)
document.body.append(controlsDiv)

const table = document.createElement('table')
table.style.borderCollapse = 'collapse'
table.style.width = '100%'

const thead = document.createElement('thead')
const tbody = document.createElement('tbody')

const headers = ['Title', 'Artist', 'Date', 'Subject', 'Style']
const headerRow = document.createElement('tr')

headers.forEach(headerText => {
    const th = document.createElement('th')
    th.textContent = headerText
    th.style.border = '1px solid #ccc'
    th.style.padding = '8px'
    th.style.backgroundColor = '#f2f2f2'
    th.style.textAlign = 'left'
    headerRow.append(th)
})

thead.append(headerRow)
table.append(thead, tbody)
document.body.append(table)

function renderTable(data) {
    tbody.innerHTML = ''

    data.forEach(painting => {
        const tr = document.createElement('tr')

        const createCell = (text) => {
            const td = document.createElement('td')
            td.textContent = text
            td.style.border = '1px solid #ccc'
            td.style.padding = '8px'
            return td
        }

        tr.append(
            createCell(painting.Title),
            createCell(painting.Artist),
            createCell(painting.Date),
            createCell(painting.Subject),
            createCell(painting.Style)
        )

        tbody.append(tr)
    })
}

sortAscButton.addEventListener('click', () => {
    paintingsData.sort((a, b) => a.Date - b.Date)
    renderTable(paintingsData)
})

sortDescButton.addEventListener('click', () => {
    paintingsData.sort((a, b) => b.Date - a.Date)
    renderTable(paintingsData)
})

async function loadData() {
    try {
        const response = await fetch(jsonUrl)
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`)
        }
        paintingsData = await response.json()
        renderTable(paintingsData)
    }

    catch (error) {
        console.error('Failed to load paintings:', error)
        tbody.innerHTML =
            `<tr>
            <td colspan='5' style='color: red; padding: 8px;'>
                Failed to load data.
            </td>
        </tr>`
    }
}

loadData()