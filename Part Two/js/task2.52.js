const jsonUrl = 'https://javascriptfoundationcourse.com/paintings.json'

let paintingsData = []

const controlsDiv = document.createElement('div')
controlsDiv.style.marginBottom = '20px'

const searchInput = document.createElement('input')
searchInput.type = 'text'
searchInput.id = 'searchInput'
searchInput.placeholder = 'Search by Title or Artist...'
searchInput.style.padding = '5px'
searchInput.style.width = '300px'

controlsDiv.append(searchInput)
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
                No paintings match your search criteria.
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

        const createArtistCell = (artistName) => {
            const td = document.createElement('td')
            td.style.border = '1px solid #ccc'
            td.style.padding = '8px'
            
            const link = document.createElement('a')
            
            const wikiSafeName = artistName.replaceAll(' ', '_')
            
            link.href = `https://en.wikipedia.org/wiki/${wikiSafeName}`
            link.textContent = artistName
            link.target = '_blank'
            
            link.style.color = '#0066cc'
            link.style.textDecoration = 'none'
            
            td.append(link)
            return td
        }

        tr.append(
            createCell(painting.Title),
            createArtistCell(painting.Artist),
            createCell(painting.Date),
            createCell(painting.Subject),
            createCell(painting.Style)
        )

        tbody.append(tr)
    })
}

searchInput.addEventListener('input', () => {
    const searchTerm = searchInput.value.toLowerCase().trim()

    const filteredData = paintingsData.filter(painting => {
        const lowerCaseTitle = painting.Title.toLowerCase()
        const lowerCaseArtist = painting.Artist.toLowerCase()

        return lowerCaseTitle.includes(searchTerm) 
        || lowerCaseArtist.includes(searchTerm)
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