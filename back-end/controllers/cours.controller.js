const Groq = require("groq-sdk");
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// --- 1. توليد الدرس (Cours) ---
exports.generateAICours = async (req, res) => {
  try {
    const { titre } = req.body;

    if (!titre) {
      return res.status(400).json({ message: "Le titre est requis." });
    }

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "Tu es un professeur académique expert en rédaction de contenus éducatifs."
        },
        {
          role: "user",
          content: `Rédige un cours complet, très détaillé et bien structuré à partir du titre suivant : "${titre}". 
          Le cours doit :
          - Être écrit en français clair et académique
          - Contenir une introduction développée
          - Expliquer en détail le contexte historique
          - Présenter les causes, les événements principaux et les conséquences
          - Donner des exemples précis et des dates importantes
          - Être long et approfondi, comme un cours destiné à des élèves ou étudiants
          - Être rédigé sous forme de paragraphes bien organisés (sans listes)
          N’écris aucun résumé, uniquement le cours détaillé.`
        }
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.5,
    });

    res.status(200).json({ cours: chatCompletion.choices[0]?.message?.content });
  } catch (error) {
    console.error("Error generating cours:", error);
    res.status(500).json({ message: "Erreur lors de la génération du cours" });
  }
};

exports.askAssistant = async (req, res) => {
  try {
    const { question, context } = req.body; 

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `Tu es un assistant pédagogique ultra-concis. 
          Réponds directement à la question sans introduction inutile (ex: "Voici la réponse..."). 
          Ta réponse doit être :
          1. Courte (maximum 2-3 phrases).
          2. Basée uniquement sur ce contexte : "${context}".
          3. Précise et claire. 
          Utilise des emojis pour rester amical mais reste très bref. ⚡`
        },
        { role: "user", content: question }
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.2,
    });

    res.status(200).json({ answer: chatCompletion.choices[0]?.message?.content });
  } catch (error) {
    res.status(500).json({ message: "Erreur" });
  }
};