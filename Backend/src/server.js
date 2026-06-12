
import app from './app.js';
import { conectarDB } from './config/database.js';
import { env } from './config/env.js';

const iniciarServidor = async () => {

    await conectarDB();

    app.listen(env.PORT, () => {
        console.log(
            `🚀 Servidor ejecutándose en http://localhost:${env.PORT}`
        );
    });

};

iniciarServidor();