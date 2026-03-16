import Piramide from "../models/Piramide.js"

describe('Teste unitário dos métodos da classe Piramide', () =>{
    test('Teste do método calcular área da base', () => {
        const piramide = new Piramide(3,3)
        const areaBase = 23.383
        expect(piramide.calcularAreaBase()).toBeCloseTo(areaBase,3)
    })
    test('Teste do método calcular área da lateral', () => {
        const piramide = new Piramide(3,3)
        const areaLateral = 35.718
        expect(piramide.calcularAreaLateral()).toBeCloseTo(areaLateral,3)
    })
    test('Teste do método calcular volume', () => {
        const piramide = new Piramide(3,3)
        const volume = 23.383
        expect(piramide.calcularVolume()).toBeCloseTo(volume,3)
    })

})