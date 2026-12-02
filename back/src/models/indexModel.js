import { User } from "./UserModel.js";
import { Publicacao } from "./PublicacaoModel.js";
import { Curtida } from "./CurtirModel.js";

// Um usuário tem várias publicações
User.hasMany(Publicacao, { foreignKey: "userId", onDelete: "CASCADE" });
Publicacao.belongsTo(User, { foreignKey: "userId" });

// Um usuário faz várias curtidas
User.hasMany(Curtida, { foreignKey: "userId", onDelete: "CASCADE" });
Curtida.belongsTo(User, { foreignKey: "userId" });

// Uma publicação recebe várias curtidas
Publicacao.hasMany(Curtida, { foreignKey: "publicacaoId", onDelete: "CASCADE" });
Curtida.belongsTo(Publicacao, { foreignKey: "publicacaoId" });

export { User, Publicacao, Curtida };
export default { User, Publicacao, Curtida };