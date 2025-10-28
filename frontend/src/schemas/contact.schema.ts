import { z as zod } from 'zod';
import { Gender, RequestType } from '../types/contact.types';

export const availabilitySchema = zod.object({
    day: zod.string().min(1, 'Jour requis'),
    hour: zod.string().min(1, 'Heure requise'),
    minute: zod.string().min(1, 'Minute requise'),
});

export const contactFormSchema = zod.object({
    gender: zod.nativeEnum(Gender, {
        error: () => ({ message: 'Veuillez sélectionner une civilité' }),
    }),
    firstName: zod.string().min(2, 'Le prénom doit contenir au moins 2 caractères'),
    lastName: zod.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
    email: zod.string().email('Email invalide'),
    phone: zod.string().optional(),
    requestType: zod.nativeEnum(RequestType, {
        error: () => ({ message: 'Veuillez sélectionner un type de demande' }),
    }),
    message: zod.string().optional(),
    availabilities: zod.array(availabilitySchema).optional(),
});

export type ContactFormValues = zod.infer<typeof contactFormSchema>;