/* eslint-disable @typescript-eslint/no-explicit-any */
import { useForm } from "../../../src/presentation/shared/hooks";
import { renderHook, act } from "@testing-library/react";

describe('Pruebas en el hook de renderHook', () => {
  test('Este test debe de regresar el estado inicial del hook', () => {
    const initialForm = { name: '', email: '' };

    const { result } = renderHook(() => useForm(initialForm));

    expect(result.current.formState).toEqual(initialForm);
    expect(result.current.formState.name).toEqual('');
    expect(result.current.formState.email).toEqual('')
  });

  test('should update form state on input change', async () => {
    const initialForm = { name: '', email: '' };
    const { result } = renderHook(() => useForm(initialForm));

    const nameInput = { target: { name: 'name', value: 'John Doe' } };
    const emailInput = { target: { name: 'email', value: 'johndoe@example.com' } };

    await act(async () => {
      result.current.onInputChange(nameInput);
    })
    expect(result.current.formState).toEqual({ name: 'John Doe', email: '' });

    await act(async () => {
      result.current.onInputChange(emailInput);
    })
    expect(result.current.formState).toEqual({ name: 'John Doe', email: 'johndoe@example.com' });
  });

  test('should reset form state on reset', async () => {
    const initialForm = { name: 'John Doe', email: 'johndoe@example.com' };
    const { result } = renderHook(() => useForm(initialForm));
    await act(async () => {
      result.current.onResetForm();
    })
    expect(result.current.formState).toEqual(initialForm); // Reset to initial state
  });
});
