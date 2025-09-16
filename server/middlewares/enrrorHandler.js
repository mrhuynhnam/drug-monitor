app.use((err, req, res, next) => {
    console.error("🔥 Error caught:", err.message); // log lỗi ra console

    res.status(err.status || 500); // gán status code (404, 500...)

    // Nếu request API → trả JSON
    if (req.originalUrl.startsWith('/api')) {
        return res.json({
            status: "error",
            message: err.message || "Internal Server Error"
        });
    }

    // Nếu request web page → render trang lỗi
    res.render("error", {
        title: "Error Page",
        status: err.status || 500,
        message: err.message || "Something went wrong. Please try again later."
    });
});