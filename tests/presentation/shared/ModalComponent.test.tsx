import React from 'react'
import { ModalComponent } from '../../../src/presentation/shared/components'
import { useModal } from '../../../src/presentation/shared/hooks'
import { render } from '@testing-library/react'
import { renderHook } from '@testing-library/react'

describe('Pruebas en <ModalComponent />', () => {
    test('Test para validar que el componente se muestre como es esperado', () => {
        const { result } = renderHook(() => useModal(false));
        const title = 'Contacto'
        const centered = true
        const message = 'Gracias! Nos pondremos en contacto contigo proximamente'

        const { container } = render(<ModalComponent
            title={title}
            show={result.current.show}
            handleClose={result.current.handleClose}   
            centered={centered}
        >
            {message}
        </ModalComponent>)
        expect(container).toMatchSnapshot()

    })
})