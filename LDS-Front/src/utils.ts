// URL base do backend
export const API_BASE_URL = "http://localhost:3000";

// Função para login
export async function loginUser(email: string, password: string) {
    const response = await fetch(`${API_BASE_URL}/cliente/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha: password })
    });
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Erro ao fazer login');
    }
    return response.json();
}

// Função para cadastro
export async function registerUser(nome: string, email: string, senha: string, telefone: string) {
    const response = await fetch(`${API_BASE_URL}/cliente`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, email, senha, telefone })
    });
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Erro ao cadastrar');
    }
    return response.json();
}
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}