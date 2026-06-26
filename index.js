import { GoogleGenAI } from '@google/genai';
import 'dotenv/config';
import readline from 'readline';

const ai = new GoogleGenAI({});


const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function iniciarChat() {
  
  const chat = ai.chats.create({
    model: 'gemini-3.5-flash',
    config: {
      
      systemInstruction: "Sos un asistente de cocina buena onda."
    }
  });

  console.log("Chat con Gemini iniciado. Para terminar la sesion escriba ¨salir0¨:\n");

  const preguntar = () => {
    rl.question('Tú: ', async (input) => {
      if (input.toLowerCase() === 'salir') {
        console.log('\nChau! Un gusto charlar.');
        rl.close();
        return;
      }

      try {
        process.stdout.write('\nGemini: Pensando...');
        
        
        const response = await chat.sendMessage({ message: input });
        
        // borrar el anterior pensando
        readline.clearLine(process.stdout, 0);
        readline.cursorTo(process.stdout, 0);
        console.log(`Gemini: ${response.text}\n`);
        
      } catch (error) {
        console.error("\nHubo un error:", error);
      }

      preguntar();
    });
  };

  preguntar();
}

iniciarChat();