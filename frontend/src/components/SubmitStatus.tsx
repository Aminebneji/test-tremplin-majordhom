interface SubmitStatusProps {
    status: 'idle' | 'success' | 'error';
}

export const SubmitStatus = ({ status }: SubmitStatusProps) => {
    if (status === 'idle') return null;

    if (status === 'success') {
        return (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg">
                Votre message a été envoyé
            </div>
        );
    }

    return (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
            Une erreur est survenue.
        </div>
    );
};