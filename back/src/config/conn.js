import {Sequelize} from "sequelize"

export const conn = new Sequelize("treinandoAde","root","123456789", {
    host : "localhost",
    dialect : "mysql",
     dialectOptions: {
    allowPublicKeyRetrieval: true
  }
})

