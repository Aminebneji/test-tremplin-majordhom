export const DAYS = [
    'Lundi',
    'Mardi',
    'Mercredi',
    'Jeudi',
    'Vendredi',
    'Samedi',
    'Dimanche',
] as const;

export const HOURS = Array.from({ length: 24 }, (_, i) =>
    i.toString().padStart(2, '0')
);

export const MINUTES = ['00', '15', '30', '45'] as const;