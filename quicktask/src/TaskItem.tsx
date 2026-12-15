import type { Task } from "./types";

type TaskItemProps = { tache: Task };
export function TaskItem({ tache }: TaskItemProps) {
  return (
    <div>
      <input type="checkbox" id="box" checked={tache.faite} readOnly />
      <label htmlFor="box"> {tache.titre} </label>
    </div>
  );
}
