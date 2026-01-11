import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Spinner, Alert, Button } from 'react-bootstrap';
import { ArrowLeft } from 'react-bootstrap-icons';
import KanbanBoard from './KanbanBoard';
import {
    getInterviewFlow,
    getCandidates,
    InterviewStep,
    Candidate
} from '../services/positionService';

const Position: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [positionName, setPositionName] = useState<string>('');
    const [interviewSteps, setInterviewSteps] = useState<InterviewStep[]>([]);
    const [candidates, setCandidates] = useState<Candidate[]>([]);

    useEffect(() => {
        const loadData = async () => {
            if (!id) {
                setError('ID de posición no válido');
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError(null);

                const positionId = parseInt(id, 10);
                if (isNaN(positionId)) {
                    throw new Error('ID de posición inválido');
                }

                // Primero cargar el flujo de entrevistas
                const flowData = await getInterviewFlow(positionId);
                setPositionName(flowData.positionName);
                setInterviewSteps(flowData.interviewSteps);

                // Luego cargar los candidatos usando los steps para mapear correctamente
                const candidatesData = await getCandidates(positionId, flowData.interviewSteps);
                setCandidates(candidatesData);
            } catch (err: any) {
                setError(err.message || 'Error al cargar los datos de la posición');
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [id]);

    const handleCandidatesUpdate = (updatedCandidates: Candidate[]) => {
        setCandidates(updatedCandidates);
    };

    const handleRetry = () => {
        if (id) {
            const loadData = async () => {
                try {
                    setLoading(true);
                    setError(null);

                    const positionId = parseInt(id, 10);
                    
                    // Primero cargar el flujo de entrevistas
                    const flowData = await getInterviewFlow(positionId);
                    setPositionName(flowData.positionName);
                    setInterviewSteps(flowData.interviewSteps);

                    // Luego cargar los candidatos usando los steps para mapear correctamente
                    const candidatesData = await getCandidates(positionId, flowData.interviewSteps);
                    setCandidates(candidatesData);
                } catch (err: any) {
                    setError(err.message || 'Error al cargar los datos de la posición');
                } finally {
                    setLoading(false);
                }
            };
            loadData();
        }
    };

    if (loading) {
        return (
            <Container className="mt-5 text-center">
                <Spinner animation="border" role="status">
                    <span className="visually-hidden">Cargando...</span>
                </Spinner>
            </Container>
        );
    }

    if (error) {
        return (
            <Container className="mt-5">
                <Alert variant="danger">
                    <Alert.Heading>Error</Alert.Heading>
                    <p>{error}</p>
                    <Button variant="primary" onClick={handleRetry}>
                        Reintentar
                    </Button>
                </Alert>
            </Container>
        );
    }

    return (
        <Container className="mt-4">
            <div className="d-flex align-items-center mb-4">
                <Button
                    variant="link"
                    onClick={() => navigate('/positions')}
                    className="p-0 me-3"
                    style={{ textDecoration: 'none' }}
                >
                    <ArrowLeft size={24} />
                </Button>
                <h2 className="mb-0">{positionName}</h2>
            </div>

            {interviewSteps.length === 0 ? (
                <Alert variant="info">
                    No hay fases definidas para esta posición.
                </Alert>
            ) : (
                <KanbanBoard
                    steps={interviewSteps}
                    candidates={candidates}
                    onCandidatesUpdate={handleCandidatesUpdate}
                />
            )}
        </Container>
    );
};

export default Position;
