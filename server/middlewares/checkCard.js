function checkCard(req, res, next) {
    const { card } = req.body;
    const num = Number(card);

    // Kiểm tra: phải là số và > 1000
    if (!card || isNaN(num) || num <= 1000) {
        return res.status(400).json({
            status: "fail",
            field: "card",
            message: "Card must be a number greater than 1000. Example: 1500"
        });
    }

    next();
}
module.exports = checkCard;