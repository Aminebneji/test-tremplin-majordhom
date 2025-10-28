import { useState } from 'react';
import type { Availability } from '../types/contact.types';
import { DAYS, HOURS, MINUTES } from '../constants/form.constants';

interface AvailabilitySelectorProps {
    currentAvailability: Availability;
    onChange: (availability: Availability) => void;
    onAdd: () => void;
    availabilities: Availability[];
    onRemove: (index: number) => void;
}

/**
 * Composant pour sélectionner et ajouter des disponibilités
 */
export const AvailabilitySelector = ({
    currentAvailability,
    onChange,
    onAdd,
    availabilities,
    onRemove,
}: AvailabilitySelectorProps) => {
    const [error, setError] = useState<string | null>(null);
    const maxDispos = 2;
    const isMaxReached = availabilities.length >= maxDispos;

    const handleAdd = () => {
        // Vérifier si la dispo est déjà présente
        const isDuplicate = availabilities.some(
            (a) =>
                a.day === currentAvailability.day &&
                a.hour === currentAvailability.hour &&
                a.minute === currentAvailability.minute
        );

        if (isDuplicate) {
            setError('Cette disponibilité existe déjà.');
            return;
        }

        // Vérifier la limite de deux dispos
        if (isMaxReached) {
            setError('Vous ne pouvez ajouter que deux disponibilités maximum.');
            return;
        }

        // Pas d'erreur -> on ajoute
        setError(null);
        onAdd();
    };

    return (
        <div>
            <h2>
                DISPONIBILITÉS POUR UNE VISITE
            </h2>

            <div className='availability-select-section'>
                {/* Sélecteur de jour */}
                <select
                    value={currentAvailability.day}
                    onChange={(e) => onChange({ ...currentAvailability, day: e.target.value })}
                >
                    {DAYS.map((day) => (
                        <option key={day} value={day}>
                            {day}
                        </option>
                    ))}
                </select>

                {/* Sélecteurs d'heure et minute */}
                <select
                    value={currentAvailability.hour}
                    onChange={(e) =>
                        onChange({ ...currentAvailability, hour: e.target.value })
                    }
                >
                    {HOURS.map((hour) => (
                        <option key={hour} value={hour}>
                            {hour}h
                        </option>
                    ))}
                </select>

                <select
                    value={currentAvailability.minute}
                    onChange={(e) =>
                        onChange({ ...currentAvailability, minute: e.target.value })
                    }
                >
                    {MINUTES.map((minute) => (
                        <option key={minute} value={minute}>
                            {minute}
                        </option>
                    ))}
                </select>
                {/* Bouton ajouter */}

                <button
                    type="button"
                    onClick={handleAdd}
                    disabled={isMaxReached}
                    className={`btn-add-avilability`}
                >
                    AJOUTER DISPO
                </button>

                {error && (
                    <p className="error-message">
                        {error}
                    </p>
                )}
            </div>

            {/* Liste des disponibilités ajoutées */}
            {availabilities.length > 0 && (
                <div >
                    {availabilities.map((avail, index) => (
                        <div
                            key={index}
                        >
                            <span>
                                {avail.day} à {avail.hour}h{avail.minute}
                            </span>
                            <button
                                type="button"
                                onClick={() => {
                                    onRemove(index);
                                    setError(null);
                                }}
                                className="remove-dispo-button"
                            >
                                ×
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
