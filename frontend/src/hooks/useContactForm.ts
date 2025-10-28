import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactFormSchema, type ContactFormValues } from '../schemas/contact.schema.ts';
import { Gender, RequestType, Availability } from '../types/contact.types';
import { contactService } from '../services/contact.service';

/**
 * Hook personnalisé pour gérer le formulaire de contact
 */
export const useContactForm = () => {
    const [availabilities, setAvailabilities] = useState<Availability[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const form = useForm<ContactFormValues>({
        resolver: zodResolver(contactFormSchema),
        defaultValues: {
            gender: Gender.M,
            requestType: RequestType.DemandeVisite,
        },
    });

    const [currentAvailability, setCurrentAvailability] = useState<Availability>({
        day: 'Lundi',
        hour: '9',
        minute: '00',
    });

    /**
     * Ajoute une disponibilité à la liste
     */
    const addAvailability = () => {
        setAvailabilities([...availabilities, { ...currentAvailability }]);
    };

    /**
     * Supprime une disponibilité de la liste
     */
    const removeAvailability = (index: number) => {
        setAvailabilities(availabilities.filter((_, i) => i !== index));
    };

    /**
     * Soumet le formulaire à l'API
     */
    const onSubmit = async (data: ContactFormValues) => {
        try {
            setIsSubmitting(true);
            setSubmitStatus('idle');

            const payload = {
                ...data,
                availabilities: availabilities.length > 0 ? availabilities : undefined,
            };

            await contactService.createContact(payload);

            setSubmitStatus('success');
            form.reset();
            setAvailabilities([]);

            setTimeout(() => setSubmitStatus('idle'), 5000);
        } catch (error) {
            console.error('Erreur lors de l\'envoi:', error);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return {
        form,
        availabilities,
        currentAvailability,
        setCurrentAvailability,
        addAvailability,
        removeAvailability,
        isSubmitting,
        submitStatus,
        onSubmit,
    };
};