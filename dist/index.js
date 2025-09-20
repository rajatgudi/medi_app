import app from "./server";
import config from "./config";
const PORT = config.port || 8000;
app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});
