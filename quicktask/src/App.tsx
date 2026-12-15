import { TaskItem } from "./TaskItem";
import type { Task } from "./types";

const tache: Task = { id: 1, titre: "Manger", faite: true };
function App() {
  return <TaskItem tache={tache} />;
}

export default App;
