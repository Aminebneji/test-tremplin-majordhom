export enum Gender {
    Mme = 'Mme',
    M = 'M',
    Autre = 'Autre',
}

export enum RequestType {
    DemandeVisite = 'Demande de visite',
    EtreRappele = 'Être rappelé.e',
    PlusDePhotos = 'Plus de photos',
}

export interface Availability {
    day: string;
    hour: string;
    minute: string;
}

export interface ContactFormData {
    gender: Gender;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    requestType: RequestType;
    message?: string;
    availabilities?: Availability[];
}