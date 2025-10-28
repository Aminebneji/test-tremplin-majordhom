import { InputHTMLAttributes, forwardRef } from 'react';

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
    error?: string;
}

/**
 * Composant input réutilisable avec gestion d'erreur
 */
export const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
    ({ error, className = '', ...props }, ref) => {
        return (
            <div>
                <input
                    ref={ref}
                    className={`form-input w-full ${className}`}
                    {...props}
                />
                {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
            </div>
        );
    }
);

FormInput.displayName = 'FormInput';