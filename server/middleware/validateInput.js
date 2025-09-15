function validateDrugInput(req, res, next) {
    const { name, dosage, card, pack, perDay } = req.body;

    if (!name || name.length <= 5) {
        return res
            .status(400)
            .json({ message: "Name must be longer than 5 characters." });
    }

    if (isNaN(card) || Number(card) <= 1000) {
        return res.status(400).json({ message: "Card must be greater than 1000." });
    }

    if (isNaN(pack) || Number(pack) <= 0) {
        return res.status(400).json({ message: "Pack must be greater than 0." });
    }

    if (isNaN(perDay) || Number(perDay) <= 0 || Number(perDay) >= 90) {
        return res
            .status(400)
            .json({ message: "PerDay must be greater than 0 and less than 90." });
    }

    const dosageRegex = /^\d{2}-morning,\d{2}-afternoon,\d{2}-night$/;

    if (!dosageRegex.test(dosage)) {
        return res.status(400).json({
            message: "Dosage must follow format: XX-morning,XX-afternoon,XX-night",
        });
    }
    next();
}

module.exports = validateDrugInput;