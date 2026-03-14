import { taskService } from './services/tasks.services.js';

const command = process.argv[2];
const args = process.argv.slice(3);

switch (command) {
    case "add":
        taskService.add(args[0]);
        break;
    case "list":
        taskService.list(args[0]);
        break;
    case "update":
        taskService.update(args[0], args[1]);
        break;
    case "delete":
        taskService.delete(args[0]);
        break;
    case "mark-in-progress":
        taskService.updateStatus(args[0], "in-progress");
        break;
    case "mark-done":
        taskService.updateStatus(args[0], "done");
        break;
    case "--help":
        // Mantém seu console.warn de ajuda aqui
        break;
    default:
        console.log("Comando não reconhecido. Use --help.");
}