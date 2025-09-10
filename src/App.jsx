import { useState, useEffect} from "react";

import Card from "./components/Card";
import axios from "axios";


export default function App() {

  const [tarjetas, setTarjetas] = useState([])
  const [popupData, setPopupData] = useState([])

  
  useEffect(() => {
    axios.get('http://localhost:8000/tarjetas')
      .then(response => {
        setTarjetas(response.data);
      })

      .catch(error => {
        console.error('Error fetching data:', error);
      });

    }, []);

    console.log(tarjetas);


  return (    

    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-2xl font-bold mb-6">Galería de Imágenes</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

         {tarjetas.map(item => (
          <Card  onClick={() => setPopupData (item)} key={item.id} {...item}  />
      ))}

      </div>

      {popupData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 ">
            <button onClick={() => setPopupData(null)} className="mt-4">
              Cerrar
            </button>
            <h2 className="text-xl font-bold mb-2">{popupData.titulo}</h2>

            <img src={popupData.imagen} alt={popupData.titulo} className="w-full h-48 object-cover" />
            
            <p className="text-gray-600">{popupData.descripcion}</p>
          </div>
        </div>
      )}

    </div>
  )
}