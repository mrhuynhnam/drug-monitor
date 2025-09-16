function checkPerDay(req, res, next) {
    const { perDay } = req.body;
    if (!perDay || Number(perDay) <= 0 || Number(perDay) >= 90) {
        return res.status(400).json({
            status: "fail",
            field: "perDay",
            message: "PerDay must be greater than 0 and less than 90. Example: 30"
        });
    }
    next();
}
module.exports = checkPerDay;