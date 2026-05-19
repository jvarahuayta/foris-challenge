import "dotenv/config";
import createApp from "./app";

const PORT = process.env.PORT ?? 4001;

const app = createApp();

app.listen(PORT, () => {
  console.log(`Auth server running on port ${PORT}`);
});
