import React from "react";
import { Provider } from "react-redux"
import { SignInPage } from "../../../../../src/presentation/pages/Auth";
import { render, screen, fireEvent } from '@testing-library/react'
import { store } from "../../../../../src/domain/store";
import fetchMock from 'jest-fetch-mock'


fetchMock.mockResponseOnce(JSON.stringify({ data: '12345' }))
jest.mock('react-router-dom', () => ({
    useNavigate: jest.fn(() => {
        const navigate = (path: string) => { };
        return navigate
    })
}));


describe('Pruebas de <SignInPage />', () => {
    test('Test para validar que el componente se muestre como es esperado', () => {
        const { container } = render(
            <Provider store={store}>
                <SignInPage />
            </Provider>
        )
        expect(container).toMatchSnapshot()
    })

    test('Test para validar el ingreso de correo electronico', () => {
        render(
            <Provider store={store}>
                <SignInPage />
            </Provider>
        )
        const input = screen.getByLabelText('Correo Electrónico');
        fireEvent.input(input, { target: { value: 'prueba@gmail.com' } })
        if (input instanceof HTMLInputElement)
            expect(input.value).toBe('prueba@gmail.com')
    })

    test('Test para validar el ingreso de contraseña', () => {
        render(
            <Provider store={store}>
                <SignInPage />
            </Provider>
        )
        const input = screen.getByLabelText('Contraseña')
        fireEvent.input(input, { target: { value: 'contra123123' } })
        if (input instanceof HTMLInputElement)
            expect(input.value).toBe('contra123123')
    })
    test('Test para validar el ingreso de confirmar correo electronico', () => {
        render(
            <Provider store={store}>
                <SignInPage />
            </Provider>
        )
        const input = screen.getByLabelText('Confirmar Correo Electrónico');
        fireEvent.input(input, { target: { value: 'prueba@gmail.com' } })
        if (input instanceof HTMLInputElement)
            expect(input.value).toBe('prueba@gmail.com')
    })

    test('Test para validar el ingreso de confirmar contraseña', () => {
        render(
            <Provider store={store}>
                <SignInPage />
            </Provider>
        )
        const input = screen.getByLabelText('Confirmar Contraseña')
        fireEvent.input(input, { target: { value: 'contra123123' } })
        if (input instanceof HTMLInputElement)
            expect(input.value).toBe('contra123123')
    })

    test('Test para emular envio de formulario', async () => {
        const emailValue = 'prueba@gmail.com'
        const passwordValue = 'pass123123'
        const { container } = render(
            <Provider store={store}>
                <SignInPage />
            </Provider>
        )
        const inputEmail = screen.getByLabelText('Correo Electrónico')
        const inputSetEmail = screen.getByLabelText('Confirmar Correo Electrónico')
        const inputPass = screen.getByLabelText('Contraseña')
        const inputSetPass = screen.getByLabelText('Confirmar Contraseña')

        fireEvent.input(inputEmail, { target: { value: emailValue } })
        fireEvent.input(inputSetEmail, { target: { value: emailValue } })
        fireEvent.input(inputPass, { target: { value: passwordValue } })
        fireEvent.input(inputSetPass, { target: { value: passwordValue } })

        const form = screen.getByRole("form")

        await fireEvent.submit(form)
        expect(container).toMatchSnapshot()

    })
})