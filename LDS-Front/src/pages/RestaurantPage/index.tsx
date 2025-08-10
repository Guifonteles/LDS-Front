import React, { useState } from "react";
import { useParams, Link as RouterLink } from "react-router-dom";
import LocationCard from "../../components/LocationCard";
import OfficialSitesCard from "../../components/OfficialSitesCard";
import Modal from "../../components/Modal";
import { restaurants } from "../../data/restaurants";
import { MapPin, Clock, Utensils, Send, Calendar, Users, ArrowLeft, Download, ChefHat, Check, Building } from "lucide-react";


export default function RestaurantPage() {
    const { name } = useParams();
    const restaurant = restaurants.find(r => r.name === name);
    
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isBookingOpen, setIsBookingOpen] = useState(false);
    const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
    const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);

    const [bookingName, setBookingName] = useState('');
    const [bookingPhone, setBookingPhone] = useState('');
    const [bookingEmail, setBookingEmail] = useState('');

    const [selectedDate, setSelectedDate] = useState('');
    const [selectedTime, setSelectedTime] = useState('');
    const [selectedPeople, setSelectedPeople] = useState('');

    const [isBooked, setIsBooked] = useState(false);


    const handleFindSlots = () => {
        if (!selectedDate || !selectedTime || !selectedPeople) {
            alert("Por favor, selecione a Data, Hora e o número de Pessoas para continuar.");
            return;
        }
        setIsBookingOpen(true);
    };

    const handleConfirmBooking = (event: React.FormEvent) => {
        event.preventDefault();
        setIsBookingOpen(false);
        setIsConfirmationOpen(true);
        setIsBooked(true);
    };

    const handleCancelBooking = () => {
        setIsBooked(false);
        setIsCancelModalOpen(false);
        setSelectedDate('');
        setSelectedTime('');
        setSelectedPeople('');
    };

    if (!restaurant) {
        return <div>Restaurante não encontrado.</div>;
    }

    return (
        <>
            <div className="flex flex-col md:flex-row gap-6 p-4 md:p-8 bg-gray-100">
                <div className="flex-1">
                    <RouterLink to="/homescreen" className="text-sm font-semibold mb-4 inline-block">&lt; Voltar</RouterLink>
                    
                    <div className="bg-white rounded-xl shadow p-6">
                        <img src={restaurant.mainImage || restaurant.image} alt={restaurant.name} className="w-full h-64 object-cover rounded-md mb-4" />
                        <h1 className="text-3xl font-bold mb-4">{restaurant.name}</h1>
                        <div className="space-y-3 text-gray-700">
                             <div className="flex items-start justify-between">
                                <div className="flex items-start">
                                    <MapPin size={20} className="mr-3 mt-1 text-gray-500"/>
                                    <p>{restaurant.address}</p>
                                </div>
                                <a href="#" className="flex items-center font-semibold text-sm whitespace-nowrap text-gray-800">
                                    <Send size={16} className="mr-2"/>
                                    Mostrar Localização
                                </a>
                            </div>
                            <div className="flex items-center">
                                <Clock size={20} className="mr-3 text-gray-500"/>
                                <p className="font-semibold text-black">{restaurant.hours}</p>
                            </div>
                            <div className="flex items-center">
                                 <Utensils size={20} className="mr-3 text-gray-500"/>
                                 <button onClick={() => setIsMenuOpen(true)} className="underline cursor-pointer">Menu</button>
                            </div>
                        </div>
                        
                        <div className="border-t my-6"></div>

                        {isBooked ? (
                            <div className="flex items-center justify-between p-4 rounded-md border">
                                <div>
                                    <p className="font-bold">Sua reserva está confirmada!</p>
                                    <div className="flex items-center gap-4 text-sm text-gray-600 mt-2">
                                        <span className="flex items-center gap-2"><Calendar size={16}/> {selectedDate} | {selectedTime}</span>
                                        <span className="flex items-center gap-2"><Users size={16}/> {selectedPeople}</span>
                                    </div>
                                </div>
                                <button onClick={() => setIsCancelModalOpen(true)} className="font-semibold text-red-600 hover:underline">
                                    Cancelar Reserva
                                </button>
                            </div>
                        ) : (
                            <div className="flex flex-wrap gap-4 items-center">
                               <div className="relative flex-grow min-w-[120px]">
                                    <Calendar size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                                    <input 
                                        type="date" 
                                        className="w-full pl-10 pr-4 py-2 border rounded-md" 
                                        value={selectedDate}
                                        onChange={(e) => setSelectedDate(e.target.value)}
                                    />
                                </div>
                                <div className="relative flex-grow min-w-[120px]">
                                    <Clock size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                                    <select 
                                        className="w-full pl-10 pr-4 py-2 border rounded-md appearance-none bg-white"
                                        value={selectedTime}
                                        onChange={(e) => setSelectedTime(e.target.value)}
                                    >
                                        <option value="" disabled>Hora</option>
                                        <option>19:00</option>
                                        <option>20:00</option>
                                        <option>21:00</option>
                                    </select>
                                </div>
                                <div className="relative flex-grow min-w-[120px]">
                                    <Users size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                                    <select 
                                        className="w-full pl-10 pr-4 py-2 border rounded-md appearance-none bg-white"
                                        value={selectedPeople}
                                        onChange={(e) => setSelectedPeople(e.target.value)}
                                    >
                                        <option value="" disabled>Pessoas</option>
                                        <option>2 Pessoas</option>
                                        <option>3 Pessoas</option>
                                        <option>4 Pessoas</option>
                                    </select>
                                </div>
                                <div className="flex items-center gap-4 text-sm">
                                    <label className="flex items-center gap-2">
                                        <input type="radio" name="seating" value="dentro" defaultChecked />
                                        Dentro
                                    </label>
                                    <label className="flex items-center gap-2">
                                        <input type="radio" name="seating" value="fora" />
                                        Fora
                                    </label>
                                </div>
                                <button onClick={handleFindSlots} className="bg-black text-white px-6 py-2 rounded-md font-semibold">Encontrar Vagas</button>
                            </div>
                        )}


                        <div className="border-t my-6"></div>
                        
                        {/* Seção de Horários Disponíveis adicionada de volta */}
                        <div>
                            <h3 className="font-semibold mb-3">Horários disponíveis</h3>
                            <div className="flex flex-wrap gap-3">
                                {restaurant.times.map(time => (
                                    <button key={time} className="bg-gray-200 text-black px-4 py-2 rounded-md font-semibold hover:bg-gray-300">
                                        {time}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="w-full md:w-1/3 lg:w-1/4">
                    <div className="flex flex-col gap-6">
                        <LocationCard />
                        <OfficialSitesCard />
                    </div>
                </div>
            </div>

            {/* ... Todos os Modais ... */}
        </>
    );
}