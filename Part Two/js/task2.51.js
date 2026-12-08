const jsonUrl = 'https://javascriptfoundationcourse.com/paintings.json'

let paintingsData = []

const controlsDiv = document.createElement('div')
controlsDiv.style.marginBottom = '20px'

const createSelect = (id, defaultText) => {
    const select = document.createElement('select')
    select.id = id
    select.style.marginRight = '10px'
    select.style.padding = '5px'

    const defaultOption = document.createElement('option')
    defaultOption.value = 'all'
    defaultOption.textContent = defaultText
    select.append(defaultOption)

    return select
}

const dateSelect = createSelect('dateSelect', 'All Centuries')
const subjectSelect = createSelect('subjectSelect', 'All Subjects')
const styleSelect = createSelect('styleSelect', 'All Styles')

const searchBtn = document.createElement('button')
searchBtn.textContent = 'Search'
searchBtn.style.padding = '5px 15px'

controlsDiv.append(dateSelect, subjectSelect, styleSelect, searchBtn)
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

    if (data.length === 0) {
        tbody.innerHTML =
            `<tr>
            <td colspan='5' style='text-align: center; padding: 15px;'>
                No paintings match your selected criteria.
            </td>
        </tr>`
        return
    }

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

function populateDropdowns(data) {
    const centuries = new Set()
    const subjects = new Set()
    const styles = new Set()

    data.forEach(painting => {
        const century = Math.floor(painting.Date / 100) * 100
        centuries.add(`${century}s`)
        subjects.add(painting.Subject)
        styles.add(painting.Style)
    })

    const appendOptions = (selectElement, uniqueItems) => {
        Array.from(uniqueItems).sort().forEach(item => {
            const option = document.createElement('option')
            option.value = item
            option.textContent = item
            selectElement.append(option)
        })
    }

    appendOptions(dateSelect, centuries)
    appendOptions(subjectSelect, subjects)
    appendOptions(styleSelect, styles)
}

searchBtn.addEventListener('click', () => {
    const selectedDate = dateSelect.value
    const selectedSubject = subjectSelect.value
    const selectedStyle = styleSelect.value

    const filteredData = paintingsData.filter(painting => {
        const paintingCentury = `${Math.floor(painting.Date / 100) * 100}s`

        const matchDate = selectedDate === 'all' 
        || paintingCentury === selectedDate

        const matchSubject = selectedSubject === 'all' 
        || painting.Subject === selectedSubject

        const matchStyle = selectedStyle === 'all' 
        || painting.Style === selectedStyle

        return matchDate && matchSubject && matchStyle
    })

    renderTable(filteredData)
})

async function loadData() {
    try {
        const response = await fetch(jsonUrl)
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`)
        }
        paintingsData = await response.json()
        populateDropdowns(paintingsData)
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