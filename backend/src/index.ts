import app from './app';
import { env } from './config/env';

const PORT = env.PORT;

app.listen(PORT, () => {
  console.log(`GoatedWear API server running on http://localhost:${PORT}`);
  console.log(`API base URL: http://localhost:${PORT}/api/v1`);
});
