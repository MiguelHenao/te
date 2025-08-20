import { useState, useEffect } from 'react';

export default function Card (){

    const [darkmode, setDarkmode] = useState(() => {
        const savedMode = localStorage.getItem('darkmode');
        return savedMode === 'true';
    });

    const toggletheme = () => setDarkmode(!darkmode);

    useEffect(() => {
        
        localStorage.setItem('darkmode', darkmode);

    }, [darkmode]);

    return (
        <div className={`max-w-sm mx-auto p-6 shadow-md rounded-lg ${darkmode ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'}`}>
            <img src="https://i.pravatar.cc/150?img=3" alt="avatar" className="rounded-full w-32 h-32 mx-auto"/>
            <h2 className={`mt-4 text-2xl font-semibold text-center ${darkmode ? 'text-white' : 'text-gray-800'}`}> JUAN CUBIDES </h2>
            <p className={`mt-2 text-center ${darkmode ? 'text-gray-400' : 'text-gray-600'}`}> Desarrolladora Front End apasionado por el diseño de interfaces</p>
            <button 
                onClick={toggletheme}
                className={`mt-4 px-4 py-2 rounded transition duration-300 
                    ${darkmode ? 'bg-blue-500 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-800 hover:bg-gray-400'}`}>
                CAMBIAR TEMA COLOR
            </button>
        </div>
    )
}