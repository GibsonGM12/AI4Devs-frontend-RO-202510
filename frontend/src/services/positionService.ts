import axios from 'axios';

const API_BASE_URL = 'http://localhost:3010';

export interface InterviewStep {
    id: number;
    name: string;
    interviewFlowId?: number;
    interviewTypeId?: number;
    orderIndex?: number;
}

export interface InterviewFlowResponse {
    positionName: string;
    interviewSteps: InterviewStep[];
}

// Respuesta del backend para interviewFlow
interface BackendInterviewFlowResponse {
    interviewFlow: {
        positionName: string;
        interviewFlow: {
            id: number;
            description: string;
            interviewSteps: InterviewStep[];
        };
    };
}

// Respuesta del backend para candidatos
interface BackendCandidate {
    id: number;
    fullName: string;
    currentInterviewStep: string; // Nombre del step, no el ID
    averageScore: number;
    applicationId: number;
}

export interface Candidate {
    id: number;
    name: string;
    current_interview_step: number; // ID del step
    score: number;
    applicationId: number;
}

export const getInterviewFlow = async (positionId: number): Promise<InterviewFlowResponse> => {
    try {
        const response = await axios.get<BackendInterviewFlowResponse>(
            `${API_BASE_URL}/position/${positionId}/interviewflow`
        );
        
        // El backend devuelve { interviewFlow: { positionName, interviewFlow: {...} } }
        const data = response.data.interviewFlow;
        
        // Transformar la respuesta del backend al formato esperado por el frontend
        return {
            positionName: data.positionName || data.interviewFlow?.description || 'Posición',
            interviewSteps: data.interviewFlow?.interviewSteps || []
        };
    } catch (error: any) {
        throw new Error(`Error al obtener el flujo de entrevistas: ${error.response?.data?.message || error.message}`);
    }
};

export const getCandidates = async (positionId: number, interviewSteps: InterviewStep[]): Promise<Candidate[]> => {
    try {
        const response = await axios.get<BackendCandidate[]>(
            `${API_BASE_URL}/position/${positionId}/candidates`
        );
        
        // Crear un mapa de nombre de step a ID para mapear correctamente
        const stepNameToIdMap = new Map<string, number>();
        interviewSteps.forEach(step => {
            stepNameToIdMap.set(step.name, step.id);
        });
        
        // Transformar la respuesta del backend al formato esperado por el frontend
        return response.data.map(candidate => ({
            id: candidate.id,
            name: candidate.fullName,
            current_interview_step: stepNameToIdMap.get(candidate.currentInterviewStep) || interviewSteps[0]?.id || 0,
            score: candidate.averageScore,
            applicationId: candidate.applicationId
        }));
    } catch (error: any) {
        throw new Error(`Error al obtener los candidatos: ${error.response?.data || error.message}`);
    }
};

export const updateCandidateStage = async (
    candidateId: number, 
    applicationId: number,
    newInterviewStepId: number
): Promise<void> => {
    try {
        await axios.put(
            `${API_BASE_URL}/candidates/${candidateId}`,
            { 
                applicationId: applicationId,
                currentInterviewStep: newInterviewStepId
            }
        );
    } catch (error: any) {
        throw new Error(`Error al actualizar la fase del candidato: ${error.response?.data || error.message}`);
    }
};
