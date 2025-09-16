function checkName(req, res, next) {
    const { name } = req.body;
    if (!name || name.length <= 5) {
        return res.status(400).json({
            status: "fail",
            field: "name",
            message: "Name must be longer than 5 characters. Example: 'Paracetamol'"
        });
    }
    next();
}
module.exports = checkName;