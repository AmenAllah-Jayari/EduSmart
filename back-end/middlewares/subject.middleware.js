exports.validateSubject = (req, res, next) => {
    let { title, plans } = req.body;

    if (typeof plans === 'string') {
        try {
            plans = JSON.parse(plans);
            req.body.plans = plans; 
        } catch (e) {
            return res.status(400).json({ message: "Format de plans invalide" });
        }
    }

    if (!title || title.trim() === "") {
        return res.status(400).json({ message: "Le nom de la matière est obligatoire" });
    }

    if (!plans || !Array.isArray(plans) || plans.length === 0) {
        return res.status(400).json({ message: "Le plan doit contenir au moins un chapitre" });
    }

    for (let i = 0; i < plans.length; i++) {
        if (!plans[i].titre || plans[i].titre.trim() === "") {
            return res.status(400).json({ message: `Le titre du chapitre ${i + 1} est vide` });
        }
    }

    next();
};