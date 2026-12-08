window.onload = function () {
    const node1 = document.getElementById('ID_1')
    const node2 = document.getElementById('ID_2')
    const node3 = document.getElementById('ID_3')
    const nodeA = document.getElementById('ID_A')
    const nodeB = document.getElementById('ID_B')
    const nodeC = document.getElementById('ID_C')

    nodeA.after(node1)
    nodeB.append(node2)
    nodeC.before(node3)
}