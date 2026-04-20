import React from 'react'
import {AuthLayout} from '../../../../../src/presentation/pages/Auth/layout'
import {render} from '@testing-library/react'

describe('Pruebas en <AuthLayout/>', () => {
    test('Test para validar que el componete se muestre como es esperado', () => {
        const {container} = render(<AuthLayout> <>salida</></AuthLayout>)
        expect(container).toMatchSnapshot()
    })
})