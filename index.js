import { GoogleGenAI } from '@google/genai';
import 'dotenv/config';
import express from 'express';
import axios from 'axios'; // Importamos axios

const app = express();
app.use(express.static('public'));
app.use(express.json());

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

/**
 * Busca una receta en la API externa de TheMealDB según el ingrediente principal.
 * @param {string} ingrediente - El ingrediente a buscar (en inglés preferentemente por la API).
 * @returns {Promise<string|null>} El nombre y preparación de la receta, o null si no encuentra.
 */
async function buscarRecetaExterna(ingrediente) {
    try {
        // Consultamos a la API abierta de recetas
        const url = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingrediente}`;
        const response = await axios.get(url);
        
        if (response.data && response.data.meals) {
            const receta = response.data.meals[0]; // Tomamos la primera opción
            return `Receta sugerida por la API: ${receta.strMeal}. ID: ${receta.idMeal}`;
        }
        return null;
    } catch (error) {
        console.error("Error en la API externa:", error.message);
        return null;
    }
}

app.post('/api/chat', async (req, res) => {
    const userMessage = req.body.message;
    
    // VALIDACIÓN CLAVE: Si el mensaje no existe o está vacío, cortamos acá
    if (!userMessage) {
        return res.status(400).json({ error: "No se envió ningún mensaje desde el frontend." });
    }

    // 1. Intentamos buscar contexto en la API externa
    let contextoExterno = "";
    // Ahora es seguro usar toLowerCase() porque sabemos que userMessage existe
    if (userMessage.toLowerCase().includes('pollo') || userMessage.toLowerCase().includes('chicken')) {
        const infoReceta = await buscarRecetaExterna('chicken');
        if (infoReceta) contextoExterno = `\n(Info de API externa: Usa esta base para tu respuesta si ayuda: ${infoReceta})`;
    }

    // 2. Le pasamos el mensaje + el contexto de la API externa a Gemini
    const chat = ai.chats.create({
        model: 'gemini-3.5-flash',
        config: { 
            systemInstruction: "Sos un asistente de cocina buena onda. Si recibís info de la API externa, usala para recomendar un plato." 
        }
    });

    try {
        const response = await chat.sendMessage({ message: userMessage + contextoExterno });
        res.json({ reply: response.text });
    } catch (error) {
        console.error("Error de Gemini:", error);
        res.status(500).json({ error: "Error al consultar a Gemini" });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});