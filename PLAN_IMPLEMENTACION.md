# Plan de Implementación: Asistente de Cocina IA 🍳🤖

## 1. Descripción del Proyecto
Desarrollo de un agente de Inteligencia Artificial utilizando la API de Gemini (`@google/genai`) y Node.js. El objetivo en esta fase inicial es establecer la conexión base y configurar el entorno colaborativo para futuras integraciones web.

## 2. Asignación de Roles 👥
Para mantener un desarrollo fluido en distintos horarios, el equipo se dividirá de la siguiente manera:

* **Programación Core (Ignacio):** Encargado de la lógica del agente, configuración de variables de entorno y futura integración del servidor web/API externa. (Horario asíncrono/nocturno).
* **Investigación de APIs e Integraciones (Compañero 1):** Búsqueda de APIs externas compatibles (ej. recetas, clima) y documentación de sus endpoints.
* **Comentarios, Pruebas y Documentación (Compañero 2):** Redacción de los informes de avance, prueba de los scripts en distintos entornos y gestión de Google Calendar.

## 3. Lista Dinámica de Tareas y Prioridades 📋
*(Usar `[x]` para marcar como completado)*

### Prioridad Alta 🔴 (Semana Actual)
- [x] Configurar repositorio en GitHub.
- [x] Instalar dependencias (`@google/genai`, `dotenv`).
- [x] Crear el script base (`index.js`) con interfaz por consola.
- [ ] Redactar y aprobar este plan de implementación con el equipo.

### Prioridad Media 🟡 (Próximos pasos - Semana 3)
- [ ] Investigar y seleccionar la API externa a integrar.
- [ ] Migrar la interfaz de consola (`readline`) a un servidor web básico (Express/HTML).
- [ ] Sincronizar fechas clave en Google Calendar compartidas con el equipo.

### Prioridad Baja 🟢 (Semana 4)
- [ ] Refinar el "System Prompt" del agente según el problema real seleccionado.
- [ ] Preparar capturas y pruebas de navegador.
- [ ] Redactar el informe crítico final.

## 4. Plan Paso a Paso 🛤️
1. **Fase de Consola (Actual):** Lograr que el bot responda correctamente en la terminal, validando que el `.env` y la key de Gemini funcionen.
2. **Fase de Transición:** Mover la lógica de consola a un entorno que permita integraciones web.
3. **Fase de Integración:** Conectar la segunda API externa y lograr que el agente cruce datos de Gemini con esa API.
4. **Fase de Cierre:** Documentación final, pruebas de autorrelleno en navegador y presentación.

## 5. Informe de Recorrido y Avance 📊
* **Fecha:** 26/06/2026
* **Estado actual:** El proyecto ya cuenta con la conexión exitosa a la API de Gemini mediante el nuevo SDK. El prompt del sistema está configurado como "asistente de cocina". La comunicación actual es a través de la consola mediante `readline`.
* **Evidencia:** 
  *(Añadir aquí capturas de pantalla de la terminal respondiendo a un input del usuario)*
  `![Captura de terminal](./ruta-a-tu-captura.png)`