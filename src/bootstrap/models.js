import sequelize from "#config/db.js";

import initUser from "#models/userEntity.js";

const models = {
    User: initUser(sequelize)
}

Object.keys(models).forEach(modelName => {
    if (models[modelName].associate) 
        models[modelName].associate(models);
});

export default models;
