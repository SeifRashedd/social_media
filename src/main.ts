import type { Request, Response, NextFunction } from 'express';
import express from 'express';
import * as routers from './module';
import { ApplicationException, errorHandler, notFoundException } from './common';


const app: express.Application = express();
app.use(express.json());


app.get('/', (req: Request, res: Response, next: NextFunction) => {
    throw new notFoundException()
    res.status(200).json({
        message: "Hello World!"
    })
})

app.use('/auth', routers.authRouter);

app.use(errorHandler);














app.listen(3000, () => {
    console.info("Server started on port 3000");
});



