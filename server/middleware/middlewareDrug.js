// server/middleware/middlewareDrug.js

// Middleware kiểm tra dữ liệu request trước khi tạo/cập nhật thuốc
module.exports = (req, res, next) => {
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).send({ message: "Request body cannot be empty!" });
    }
    console.log("✅ MiddlewareDrug chạy thành công!");
    next();
};