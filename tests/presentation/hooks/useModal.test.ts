import { act, renderHook } from "@testing-library/react";
import { useModal } from "../../../src/presentation/shared/hooks";

describe('Pruebas en el hook de useModal', () => {
  test('Este test debe de regresar el estado inicial del hook', () => {
    const { result } = renderHook(() => useModal(false))
    const { show } = result.current

    expect(show).toBeFalsy()
  })

  test('Este test debe de validar que la funcion de show funcione correctamente', async () => {
    const { result } = renderHook(() => useModal(false))
    const { show, handleShow } = result.current
    expect(show).toBeFalsy()
    await act(async () => {
      handleShow();
    })
    expect(result.current.show).toBeTruthy()
  })

  test('Este test debe validar quela funcion de close funciones correctamente', async () => {
    const { result } = renderHook(() => useModal(true))
    const { show, handleClose } = result.current
    expect(show).toBeTruthy()
    await act(async () => {
      handleClose();
    });
    expect(result.current.show).toBeFalsy()
  })
})