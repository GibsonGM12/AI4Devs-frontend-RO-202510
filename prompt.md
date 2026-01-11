### Prompt 0
IA: ChatGPT

Necesito que me ayudes a construir un prompt para cursor, ayudame a pulirlo para obtener mejores resultados:
Todo esto se hará en el proyecto que esta en el folder llamado @frontend.
Tu misión en este ejercicio es crear la interfaz "position", una página en la que poder visualizar y gestionar los diferentes candidatos de una posición específica.
... (explicacion del ejercicio en el portal)
Recuerda hacer test con la libreria de jest que ya esta instalada en el proyecto


### Prompt 1
IA: Cursor

Actúa como un desarrollador frontend senior especializado en React/TypeScript (o el stack que detectes en el proyecto).

Contexto del proyecto:
- Todo el desarrollo debe realizarse dentro del proyecto ubicado en el folder `@frontend`.
- La estructura global de la página ya existe (header, menú, footer).
- La página de listado de posiciones ya está implementada.
- Tu tarea es desarrollar únicamente el contenido interno de la página "position".

Objetivo:
Crear la interfaz "Position", una página que permita visualizar y gestionar los candidatos de una posición específica mediante un tablero tipo Kanban.

Descripción funcional:
- La página debe mostrar un tablero Kanban donde:
  - Cada columna representa una fase del proceso de contratación.
  - Cada tarjeta representa un candidato.
  - Las tarjetas pueden moverse entre columnas usando drag & drop para actualizar su fase.

Requerimientos de UI/UX:
1. Mostrar el título de la posición en la parte superior de la página.
2. Incluir una flecha a la izquierda del título que permita volver al listado de posiciones.
3. Renderizar dinámicamente tantas columnas como fases existan en el proceso.
4. Cada tarjeta de candidato debe mostrar:
   - Nombre completo
   - Puntuación media
5. El diseño debe ser responsive:
   - En desktop: columnas en horizontal.
   - En móvil: columnas apiladas verticalmente ocupando todo el ancho.
6. Mantener consistencia visual con el resto del proyecto.

Endpoints disponibles:
- GET `/positions/:id/interviewFlow`
  - Devuelve:
    - `positionName`: título de la posición
    - `interviewSteps`: lista de fases (id, name)

- GET `/positions/:id/candidates`
  - Devuelve:
    - `id`
    - `name`
    - `current_interview_step`
    - `score`

- PUT `/candidates/:id/stage`
  - Payload:
    - `new_interview_step` (interview_step_id)
  - Se debe llamar cuando un candidato sea movido a otra columna.

Requerimientos técnicos:
- Obtener el `positionId` desde la ruta.
- Manejar estados de carga y error.
- Actualizar la UI de forma optimista al mover un candidato.
- Sincronizar el cambio con el backend usando el endpoint PUT.
- Revertir el cambio si el backend responde con error.
- Organizar el código de forma limpia y reutilizable (componentes, hooks si aplica).

Entregables esperados:
- Componentes necesarios para la página Position.
- Lógica de consumo de APIs.
- Implementación del drag & drop.
- Código claro, comentado cuando sea necesario y alineado con buenas prácticas.

Antes de implementar:
- Analiza el stack del proyecto.
- Revisa patrones existentes.
- Reutiliza componentes y estilos cuando sea posible.

Empieza explicando brevemente tu enfoque y luego implementa la solución.

### Reparación de Errores:

### Prompt 2:
Al dar click en el boton "Ver proceso" en Posiciones, me aparece el siguiente error: Error al obtener el flujo de entrevistas: <!DOCTYPE html> <html lang="en"> <head> <meta charset="utf-8"> <title>Error</title> </head> <body> <pre>Cannot GET /positions/2/interviewFlow</pre> </body> </html>