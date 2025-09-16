function checkDosage(req, res, next) {
    const { dosage } = req.body;
    const dosageRegex = /^\d{2}-morning,\d{2}-afternoon,\d{2}-night$/;

    if (!dosageRegex.test(dosage)) {
        return res.status(400).json({
            status: "fail",
            field: "dosage",
            message: "Dosage must follow format 'XX-morning,XX-afternoon,XX-night'. Example: '01-morning,02-afternoon,03-night'"
        });
    }
    next();
}
module.exports = checkDosage;