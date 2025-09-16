function checkPack(req, res, next) {
    const { pack } = req.body;
    if (!pack || Number(pack) <= 5) {
        return res.status(400).json({
            status: "fail",
            field: "pack",
            message: "Pack must be greater than 0. Example: 5"
        });
    }
    next();
}
module.exports = checkPack;