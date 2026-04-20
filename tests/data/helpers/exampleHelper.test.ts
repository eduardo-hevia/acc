import {testFunction} from '../../../src/data/helpers'

const generarListaRandom = () => {
    const palabras = ['manzana', 'banana', 'naranja', 'pera', 'uva', 'sandía', 'piña', 'melón', 'cereza', 'fresa'];
    const lista: string[] = [];
  
    for (let i = 0; i < 5; i++) {
      const indice = Math.floor(Math.random() * palabras.length);
      lista.push(palabras[indice]);
    }
  
    return lista;
  }

describe("Pruebas en helper modelo", ()=>{
    test("Valida que el objeto que retorne sea igual al objetos que ingreso", ()=>{
        const esperado = generarListaRandom()
        const resultado = testFunction(esperado)
        expect(resultado).toEqual(esperado)
    })
})