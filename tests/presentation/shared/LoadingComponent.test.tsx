import React from 'react'
import { LoadingComponent } from '../../../src/presentation/shared/components'
import { render } from '@testing-library/react'

describe('Pruebas en <LoadingComponent/>', () => {
    test('Test para validar que el componente se muestre como es esperado', () => {
        const { container } = render(<LoadingComponent />)
        expect(container).toMatchSnapshot()

    })
})