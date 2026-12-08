window.onload = function () {
    const first = document.getElementById('first')
    const second = document.getElementById('second')
    const third = document.getElementById('third')
    const fourth = document.getElementById('fourth')

    first.insertAdjacentHTML('beforebegin', '<b>Before begin</b>')
    second.insertAdjacentHTML('afterbegin', '<b>After begin</b><br>')
    third.insertAdjacentHTML('beforeend', '<br><b>Before end</b>')
    fourth.insertAdjacentHTML('afterend', '<b>After end</b>')
}