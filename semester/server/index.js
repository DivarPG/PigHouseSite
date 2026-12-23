import { app } from "./app.js";
const server = app.listen(Number(process.env.PORT || 3000), () => {
  const { port } = server.address();
  console.log("Хрюшин дом • http://localhost:" + port);
  process.send?.(port);
});
