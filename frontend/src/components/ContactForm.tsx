import { Gender, RequestType } from '../types/contact.types';
import { useContactForm } from '../hooks/useContactForm';
import { FormInput } from './FormInput';
import { RadioGroup } from './RadioGroup';
import { AvailabilitySelector } from './AvailabilitySelector';
import { SubmitStatus } from './SubmitStatus';

/**
 * Composant principal du formulaire de contact
 */
export default function ContactForm() {
    const {
        form: { register, handleSubmit, formState: { errors } },
        availabilities,
        currentAvailability,
        setCurrentAvailability,
        addAvailability,
        removeAvailability,
        isSubmitting,
        submitStatus,
        onSubmit,
    } = useContactForm();

    return (
        <div className="contact-form-container">

            <div className="contact-form-card">
                <h1 className="contact-title">
                    CONTACTEZ L'AGENCE
                </h1>

                <form onSubmit={handleSubmit(onSubmit)}>
                    {/* Layout en 2 colonnes */}
                    <div className="form-grid gap-24">
                        {/* Colonne gauche - Coordonnées et Disponibilités */}
                        <div className='left-section'>
                            {/* Section Coordonnées */}
                            <section>
                                <h2 className="form-section-title">
                                    VOS COORDONNÉES
                                </h2>

                                {/* Genre */}
                                <div>
                                    <RadioGroup
                                        options={Object.values(Gender)}
                                        register={register('gender')}
                                        error={errors.gender?.message}
                                    />
                                </div>

                                {/* Nom et Prénom sur la même ligne */}
                                <div className="name-inputs">
                                    <FormInput
                                        type="text"
                                        placeholder="Nom"
                                        {...register('lastName')}
                                        error={errors.lastName?.message}
                                    />
                                    <FormInput
                                        type="text"
                                        placeholder="Prénom"
                                        {...register('firstName')}
                                        error={errors.firstName?.message}
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <FormInput
                                        type="email"
                                        placeholder="Adresse mail"
                                        {...register('email')}
                                        error={errors.email?.message}
                                    />
                                </div>

                                {/* Téléphone */}
                                <div>
                                    <FormInput
                                        type="tel"
                                        placeholder="Téléphone"
                                        {...register('phone')}
                                        error={errors.phone?.message}
                                    />
                                </div>
                            </section>

                            {/* Section Disponibilités */}
                            <AvailabilitySelector
                                currentAvailability={currentAvailability}
                                onChange={setCurrentAvailability}
                                onAdd={addAvailability}
                                availabilities={availabilities}
                                onRemove={removeAvailability}
                            />
                        </div>

                        {/* Colonne droite - Message */}
                        <div className="message-section">
                            <section>
                                <h2 className="form-section-title">
                                    VOTRE MESSAGE
                                </h2>

                                {/* Type de demande */}
                                <div>
                                    <RadioGroup
                                        options={Object.values(RequestType)}
                                        register={register('requestType')}
                                        error={errors.requestType?.message}
                                    />
                                </div>

                                {/* Zone de texte */}
                                <div>
                                    <textarea
                                        placeholder="Votre message"
                                        {...register('message')}
                                        rows={10}
                                        className="message-section-input form-textarea focus:ring-orange-400 resize-none"
                                    />
                                    {errors.message && (
                                        <p>
                                            {errors.message.message}
                                        </p>
                                    )}
                                </div>
                            </section>
                        </div>
                    </div>

                    {/* Bouton Envoyer - aligné à droite */}
                    <div>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="btn-submit"
                        >
                            {isSubmitting ? 'ENVOI...' : 'ENVOYER'}
                        </button>
                    </div>

                    {/* Status de soumission */}
                    <SubmitStatus status={submitStatus} />
                </form>
            </div>

        </div >
    );
}