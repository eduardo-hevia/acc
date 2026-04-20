export const ModalComponent = (props: modalProps) => {
    return (
        <>
            {props.show && (
                <div className="fixed inset-0 bg-gray-500 bg-opacity-50 flex items-center justify-center z-50">
                    <div className={`bg-white rounded-lg shadow-lg p-6 w-full max-w-${props.size === 'lg' ? '4xl' : props.size === 'sm' ? 'sm' : '2xl'} relative`}>
                        <div className="flex justify-between items-center">
                            <h3 className="text-xl font-semibold">{props.title}</h3>
                            <button onClick={props.handleClose} className="text-gray-600 hover:text-gray-800">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <div className="mt-4">
                            {props.children}
                        </div>
                        <div className="mt-6 flex justify-end">
                            <button onClick={props.handleClose} className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600">
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

interface modalProps {
    title?: string,
    children: any;
    show: boolean;
    handleClose(): void;
    centered?: boolean;
    size: 'sm' | 'lg' | 'xl';
}

ModalComponent.defaultProps = {
    centered: false,
    size: 'default',
}
