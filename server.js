import app from "#bootstrap/app.js";
import { connectDB } from "#bootstrap/database.js";
import sequelize from "#config/db.js";

const PORT = process.env.PORT || 3000;

await connectDB(sequelize);

// await sequelize.sync({
//     force: true
// });

app.listen(PORT, () => {
    console.log(`Server is running in port ${PORT}`);
});