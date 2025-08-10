import React, { useState } from 'react';
import { Save, PlusCircle, Trash2, Edit } from 'lucide-react';
import Modal from '../../components/Modal';
import { Link } from 'react-router-dom'; // 1. Importe o Link

// Dados mocados para as mesas
const tablesData = [
    { id: 1, name: 'Mesa 01', capacity: 4 },
    { id: 2, name: 'Mesa 02', capacity: 2 },
    { id: 3, name: 'Mesa 03', capacity: 6 },
    { id: 4, name: 'Mesa 04', capacity: 4 },
];

export default function AdminSettingsPage() {
    // Estado para controlar se o modal de mesas está aberto
    const [isTableModalOpen, setIsTableModalOpen] = useState(false);
    // Estado para controlar a "tela" dentro do modal
    const [modalView, setModalView] = useState<'list' | 'add'>('list');

    const handleAddTableSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        alert('Nova mesa adicionada!');
        setModalView('list');
    }

    return (
        <>
            <div className="space-y-8">
                {/* Seção de Informações da Loja */}
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-xl font-bold mb-4">Informações da Loja</h2>
                    <form className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium">Nome do Restaurante</label>
                                <input type="text" defaultValue="PollGreen Irish Pub" className="w-full mt-1 p-2 border rounded-md" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium">Tipo de Cozinha</label>
                                <input type="text" defaultValue="Irlandesa, Pub" className="w-full mt-1 p-2 border rounded-md" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium">Endereço</label>
                            <input type="text" defaultValue="R. Domingos Olímpio, 219 - Centro, Sobral - CE" className="w-full mt-1 p-2 border rounded-md" />
                        </div>
                        <div className="flex justify-between items-center pt-2">
                             <button 
                                type="button" 
                                onClick={() => {
                                    setModalView('list');
                                    setIsTableModalOpen(true);
                                }}
                                className="font-semibold text-blue-600 hover:underline"
                            >
                                Gerenciar Mesas
                            </button>
                            <button type="submit" className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-md font-semibold">
                                <Save size={18} />
                                Salvar Alterações
                            </button>
                        </div>
                    </form>
                </div>

                {/* Seção de Horário de Funcionamento */}
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-xl font-bold mb-4">Horário de Funcionamento</h2>
                    <div className="space-y-3">
                        {['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'].map(day => (
                            <div key={day} className="grid grid-cols-3 items-center gap-4">
                                <span className="font-medium">{day}</span>
                                <div className="flex items-center gap-2">
                                    <input type="time" defaultValue="11:30" className="w-full p-2 border rounded-md" />
                                    <span>até</span>
                                    <input type="time" defaultValue="23:00" className="w-full p-2 border rounded-md" />
                                </div>
                                <label className="flex items-center gap-2 text-sm">
                                    <input type="checkbox" /> Fechado
                                </label>
                            </div>
                        ))}
                    </div>
                    <div className="text-right mt-4">
                        <button type="submit" className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-md font-semibold">
                        <Save size={18} />
                        Salvar Horários
                        </button>
                    </div>
                </div>

                {/* Seção de Gerenciamento do Cardápio */}
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-xl font-bold mb-4">Gerenciamento do Cardápio</h2>
                    <p className="text-gray-600 mb-4">Adicione, edite ou remova itens do seu cardápio.</p>
                    {/* 2. Botão agora é um Link */}
                    <Link to="/admin/menu" className="font-semibold text-blue-600 hover:underline">
                        Ir para a página de Cardápio
                    </Link>
                </div>
            </div>

            {/* Modal ÚNICO para Gerenciar e Adicionar Mesas */}
            <Modal isOpen={isTableModalOpen} onClose={() => setIsTableModalOpen(false)}>
                {modalView === 'list' ? (
                    <div className="flex flex-col">
                        <h2 className="text-xl font-bold mb-4">Gerenciar Mesas</h2>
                        <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                            {tablesData.map(table => (
                                <div key={table.id} className="flex items-center justify-between border p-3 rounded-md">
                                    <div>
                                        <p className="font-semibold">{table.name}</p>
                                        <p className="text-sm text-gray-500">{table.capacity} lugares</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button className="p-2 text-gray-600 hover:text-black"><Edit size={18} /></button>
                                        <button className="p-2 text-gray-600 hover:text-red-600"><Trash2 size={18} /></button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="border-t mt-4 pt-4 space-y-4">
                            <button onClick={() => setModalView('add')} className="flex items-center gap-2 text-blue-600 font-semibold">
                                <PlusCircle size={20} />
                                Adicionar Mesa
                            </button>
                            <div className="flex justify-end gap-3">
                                <button onClick={() => setIsTableModalOpen(false)} className="px-4 py-2 border rounded-md font-semibold">Voltar</button>
                                <button className="px-4 py-2 bg-black text-white rounded-md font-semibold">Salvar</button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col">
                        <h2 className="text-xl font-bold mb-6">Adicionar Nova Mesa</h2>
                        <form className="space-y-4" onSubmit={handleAddTableSubmit}>
                            <div>
                                <label className="block text-sm font-medium">Número da Mesa</label>
                                <input type="number" placeholder="Ex: 15" className="w-full mt-1 p-2 border rounded-md" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium">Número de Pessoas</label>
                                <input type="number" placeholder="Ex: 4" className="w-full mt-1 p-2 border rounded-md" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">Localização</label>
                                <div className="flex gap-4">
                                    <label className="flex items-center gap-2">
                                        <input type="radio" name="location" value="dentro" defaultChecked /> Dentro
                                    </label>
                                    <label className="flex items-center gap-2">
                                        <input type="radio" name="location" value="fora" /> Fora
                                    </label>
                                </div>
                            </div>
                            <div className="flex justify-end gap-3 pt-4">
                                <button type="button" onClick={() => setModalView('list')} className="px-4 py-2 border rounded-md font-semibold">Cancelar</button>
                                <button type="submit" className="px-4 py-2 bg-black text-white rounded-md font-semibold">Adicionar Mesa</button>
                            </div>
                        </form>
                    </div>
                )}
            </Modal>
        </>
    );
}