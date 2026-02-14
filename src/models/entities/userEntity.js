import { Model } from "sequelize";
import userDefinition from "#definitions/userDefinition.js";

export default (sequelize) => {
    class User extends Model {
        static associate(models) {
            
        }
    }

    const options = {
        sequelize
    }
    
    User.init(userDefinition, options);

    return User;
}