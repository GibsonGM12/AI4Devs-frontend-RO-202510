import React, { useState } from 'react';
import { Alert } from 'react-bootstrap';
import KanbanColumn from './KanbanColumn';
import { Candidate, InterviewStep } from '../services/positionService';
import { updateCandidateStage } from '../services/positionService';

interface KanbanBoardProps {
    steps: InterviewStep[];
    candidates: Candidate[];
    onCandidatesUpdate: (updatedCandidates: Candidate[]) => void;
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({
    steps,
    candidates,
    onCandidatesUpdate
}) => {
    const [draggedCandidate, setDraggedCandidate] = useState<Candidate | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleDragStart = (e: React.DragEvent, candidate: Candidate) => {
        setDraggedCandidate(candidate);
        setError(null);
        e.dataTransfer.effectAllowed = 'move';
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    };

    const handleDrop = async (e: React.DragEvent, targetStepId: number) => {
        e.preventDefault();
        
        if (!draggedCandidate) return;

        // No hacer nada si el candidato ya está en esa fase
        if (draggedCandidate.current_interview_step === targetStepId) {
            setDraggedCandidate(null);
            return;
        }

        // Guardar el estado original para poder revertir si falla
        const originalStepId = draggedCandidate.current_interview_step;
        const originalCandidates = [...candidates];

        // Actualización optimista
        const updatedCandidates = candidates.map((candidate) =>
            candidate.id === draggedCandidate.id
                ? { ...candidate, current_interview_step: targetStepId }
                : candidate
        );
        onCandidatesUpdate(updatedCandidates);
        setDraggedCandidate(null);

        try {
            // Llamar a la API para actualizar la fase
            await updateCandidateStage(
                draggedCandidate.id, 
                draggedCandidate.applicationId,
                targetStepId
            );
            setError(null);
        } catch (err: any) {
            // Revertir el cambio si falla
            onCandidatesUpdate(originalCandidates);
            setError(err.message || 'Error al actualizar la fase del candidato');
        }
    };

    return (
        <div>
            {error && (
                <Alert variant="danger" dismissible onClose={() => setError(null)} className="mb-3">
                    {error}
                </Alert>
            )}
            <div
                className="kanban-board d-flex"
                style={{
                    overflowX: 'auto',
                    paddingBottom: '1rem'
                }}
            >
                {steps.map((step) => (
                    <KanbanColumn
                        key={step.id}
                        step={step}
                        candidates={candidates}
                        onDragOver={handleDragOver}
                        onDrop={handleDrop}
                        onDragStart={handleDragStart}
                    />
                ))}
            </div>
        </div>
    );
};

export default KanbanBoard;
