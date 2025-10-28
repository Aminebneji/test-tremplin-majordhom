import { type UseFormRegisterReturn } from 'react-hook-form';

interface RadioGroupProps {
    options: readonly string[] | string[];
    register: UseFormRegisterReturn;
    error?: string;
}

/**
 * Composant radio group réutilisable
 */
export const RadioGroup = ({ options, register, error }: RadioGroupProps) => {
    return (
        <div>
            <div>
                {options.map((option) => (
                    <label key={option}>
                        <input
                            type="radio"
                            value={option}
                            {...register}
                        />
                        <span>{option}</span>
                    </label>
                ))}
            </div>
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
    );
};