import express, {} from 'express';
import { requestLogger } from './middleware/requestLogger.js';
import todoRoutes from './routes/todo.js';
const app = express();
app.use(express.json());
app.use(requestLogger);
// app.get('/', (req, res) => {
//   console.log(req.method);
//   res.json({ message: 'hello world' });
// });
app.use(todoRoutes);
app.use((err, req, res, next) => {
    res.status(500).json({ message: 'An error occured!' });
});
app.listen(3000);
