import React from 'react';
import { Card } from 'react-bootstrap';
import { Candidate } from '../services/positionService';

interface CandidateCardProps {
    candidate: Candidate;
    onDragStart: (e: React.DragEvent, candidate: Candidate) => void;
}

const CandidateCard: React.FC<CandidateCardProps> = ({ candidate, onDragStart }) => {
    return (
        <Card
            className="mb-3 shadow-sm candidate-card"
            draggable
            onDragStart={(e) => onDragStart(e, candidate)}
            style={{ cursor: 'grab' }}
        >
            <Card.Body>
                <Card.Title className="h6 mb-2">{candidate.name}</Card.Title>
                <Card.Text className="mb-0">
                    <small className="text-muted">
                        <strong>Puntuación:</strong> {candidate.score != null ? candidate.score.toFixed(1) : 'N/A'}
                    </small>
                </Card.Text>
            </Card.Body>
        </Card>
    );
};

export default CandidateCard;
