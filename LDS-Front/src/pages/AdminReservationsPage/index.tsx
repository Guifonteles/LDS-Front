import React from 'react';
import { Users, Clock } from 'lucide-react';

// Dados mocados para as reservas
const reservations = [
    { name: 'Jhonatan G.', people: 2, time: '12:15 PM', status: 'Confirmado' },
    { name: 'Maria S.', people: 4, time: '12:30 PM', status: 'Confirmado' },
    { name: 'Carlos P.', people: 3, time: '13:00 PM', status: 'Confirmado' },
];

// Dados mocados para as mesas
const tables = [
    { id: 1, status: 'Disponível' }, { id: 2, status: 'Reservado' }, { id: 3, status: 'Ocupado' },
    { id: 4, status: 'Disponível' }, { id: 5, status: 'Disponível' }, { id: 6, status: 'Reservado' },
];

const getStatusClass = (status: string) => {
    switch (status) {
        case 'Disponível': return 'bg-green-500';
        case 'Reservado': return 'bg-orange-500';
        case 'Ocupado': return 'bg-red-500';
        default: return 'bg-gray-400';
    }
};

export default function AdminReservationsPage() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Coluna da Esquerda: Reservas */}
            <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow">
                <h2 className="text-xl font-bold mb-4">Reservas</h2>
                <input type="date" className="w-full p-2 border rounded-md mb-6" defaultValue={new Date().toISOString().substring(0, 10)} />
                
                <div className="space-y-4">
                    {reservations.map((res, index) => (
                        <div key={index} className="border rounded-md p-4">
                            <div className="flex justify-between items-start">
                                <h3 className="font-bold">{res.name}</h3>
                                <span className="text-xs font-semibold text-green-700 bg-green-100 px-2 py-1 rounded-full">{res.status}</span>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-gray-600 mt-2">
                                <span className="flex items-center gap-2"><Users size={16} /> {res.people} Pessoas</span>
                                <span className="flex items-center gap-2"><Clock size={16} /> {res.time}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Coluna da Direita: Salão */}
            <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold">Salão</h2>
                    <select className="p-2 border rounded-md">
                        <option>Salão Principal</option>
                        <option>Área Externa</option>
                    </select>
                </div>
                <div className="grid grid-cols-4 md:grid-cols-6 gap-4 p-4 border rounded-md">
                    {tables.map(table => (
                        <div key={table.id} className={`p-4 rounded-md text-white text-center ${getStatusClass(table.status)}`}>
                            <p className="font-bold text-lg">{table.id}</p>
                            <p className="text-xs">{table.status}</p>
                        </div>
                    ))}
                </div>
                <div className="text-right mt-4">
                    <button className="bg-black text-white px-4 py-2 rounded-md font-semibold">Adicionar Mesa</button>
                </div>
            </div>
        </div>
    );
}