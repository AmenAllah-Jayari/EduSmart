const Groq = require("groq-sdk");

// تأكد من إضافة GROQ_API_KEY في ملف .env
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

exports.generateAIQuiz = async (req, res) => {
  try {
    const { cours } = req.body;

    if (!cours || cours.length < 20) {
      return res.status(400).json({ message: "Le contenu du cours est trop court." });
    }

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `Tu es un expert en éducation. Génère exactement 10 questions à choix multiples (QCM) basées sur le texte du cours fourni.
          Réponds UNIQUEMENT sous forme d'un tableau JSON d'objets.
          Chaque objet doit suivre ce format exact: 
          {"question": "la question ici", "choices": ["réponse correcte", "faux 1", "faux 2"], "correctIndex": 0}`
        },
        {
          role: "user",
          content: `Voici le cours : "${cours}"`
        }
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.3,
    });

    let content = chatCompletion.choices[0]?.message?.content;
    
    // تنظيف المخرجات من أي زوائد
    const jsonMatch = content.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      content = jsonMatch[0];
    }

    res.status(200).json(JSON.parse(content));
  } catch (error) {
    console.error("GROQ ERROR:", error);
    res.status(500).json({ message: "Erreur lors de la génération du quiz", error: error.message });
  }
};