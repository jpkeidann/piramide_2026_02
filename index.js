import Piramide from './models/Piramide.js'

let resposta = document.getElementById('resposta')
let btnCalcular = document.getElementById('btnCalcular')

btnCalcular.addEventListener('click', (e) => {
    e.preventDefault()

    let aresta = Number(document.getElementById('aresta').value)
    let altura = Number(document.getElementById('altura').value)
    console.log('================================')
    console.log(' --- Programa PyramidDesign ---')
    console.log('================================')
    
    let piramide = new Piramide(aresta,altura)
    
    let areaBase = piramide.calcularAreaBase()
    let areaLateral = piramide.calcularAreaLateral()
    let volume = piramide.calcularVolume()

    resposta.innerHTML = ''
    resposta.innerHTML = `
    <p> O valor da área da base é ${areaBase.toFixed(3)} m²</p>
    <p> O valor da área Lateral é ${areaLateral.toFixed(3)} m²</p>
    <p> O valor do volume é ${volume.toFixed(3)} m³</p>
    `
    
    console.log(` O valor da área da base é ${areaBase.toFixed(3)} m²`)
    console.log(` O valor da área Lateral é ${areaLateral.toFixed(3)} m²`)
    console.log(` O valor do volume é ${volume.toFixed(3)} m³`)
})
