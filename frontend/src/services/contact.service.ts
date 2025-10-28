import axios from 'axios';
import { type ContactFormData } from '../types/contact.types.ts';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export const contactService = {
  /**
   * Envoie les données du formulaire de contact à l'API
   */
  async createContact(data: ContactFormData): Promise<ContactFormData> {
    const response = await axios.post<ContactFormData>(
      `${API_URL}/api/contacts`,
      data
    );
    return response.data;
  },
};