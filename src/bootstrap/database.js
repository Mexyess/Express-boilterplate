export const connectDB = async (sequelize) => {
    try {
        await sequelize.authenticate();
    }catch {
        process.exit(1);
    }
}