import React from 'react';
import { Card } from 'react-bootstrap';
import CandidateCard from './CandidateCard';
import { Candidate, InterviewStep } from '../services/positionService';

interface KanbanColumnProps {
    step: InterviewStep;
    candidates: Candidate[];
    onDragOver: (e: React.DragEvent) => void;
    onDrop: (e: React.DragEvent, targetStepId: number) => void;
    onDragStart: (e: React.DragEvent, candidate: Candidate) => void;
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({
    step,
    candidates,
    onDragOver,
    onDrop,
    onDragStart
}) => {
    const stepCandidates = candidates.filter(
        (candidate) => candidate.current_interview_step === step.id
    );

    return (
        <div
            className="kanban-column"
            onDragOver={onDragOver}
            onDrop={(e) => onDrop(e, step.id)}
            style={{
                minWidth: '280px',
                maxWidth: '280px',
                marginRight: '1rem',
                marginBottom: '1rem'
            }}
        >
            <Card className="h-100 shadow-sm">
                <Card.Header className="bg-primary text-white">
                    <h6 className="mb-0">{step.name}</h6>
                    <small className="text-white-50">
                        {stepCandidates.length} candidato{stepCandidates.length !== 1 ? 's' : ''}
                    </small>
                </Card.Header>
                <Card.Body
                    style={{
                        minHeight: '400px',
                        maxHeight: '600px',
                        overflowY: 'auto',
                        backgroundColor: '#f8f9fa'
                    }}
                >
                    {stepCandidates.length === 0 ? (
                        <div className="text-center text-muted py-4">
                            <small>No hay candidatos en esta fase</small>
                        </div>
                    ) : (
                        stepCandidates.map((candidate) => (
                            <CandidateCard
                                key={candidate.id}
                                candidate={candidate}
                                onDragStart={onDragStart}
                            />
                        ))
                    )}
                </Card.Body>
            </Card>
        </div>
    );
};

export default KanbanColumn;
