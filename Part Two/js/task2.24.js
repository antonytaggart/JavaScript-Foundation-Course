window.onload = function () {
    const haiku = `An old silent <b>pond</b><br> 
    A <i>frog</i> jumps into the pond<br>
    <span style="display:none">splash! Silence again</span>`

    const property1 = document.getElementById('innerHTML')
    property1.innerHTML = haiku

    const property2 = document.getElementById('innerText')
    property2.innerText = haiku

    const property3 = document.getElementById('textContent')
    property3.textContent = haiku
}