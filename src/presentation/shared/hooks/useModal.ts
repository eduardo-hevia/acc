import { useState } from "react"

export const useModal = (initialValue: boolean = false) => {

    const [show, setShow] = useState(initialValue);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    return {
        show, 
        handleClose, 
        handleShow
    }
}