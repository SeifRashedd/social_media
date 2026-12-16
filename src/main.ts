import type { Request, Response, NextFunction } from 'express';
import express from 'express';
import * as routers from './module';
import { ApplicationException, errorHandler, notFoundException } from './common';
import { port } from './config/config.service';
import { dpconnect } from './database/connection';
import cors from 'cors'

const app: express.Application = express();
app.use(cors())

app.use(express.json());


dpconnect().then(() => {

    app.listen(port, () => {
        console.info(`server started on port ${port}`);
    });

})


app.use(express.json());


app.get('/', (req: Request, res: Response, next: NextFunction) => {
    throw new notFoundException()
    res.status(200).json({
        message: "Hello World!"
    })
})

app.use('/auth', routers.authRouter);

app.use(errorHandler);
















