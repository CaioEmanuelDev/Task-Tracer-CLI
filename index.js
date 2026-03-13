import fs from "fs";

/**
 * Exemplo de estrutura do arquivo tasks.json:
 * [
  {
    "id": 1,
    "description": "Comprar pão",
    "status": "todo",
    "createdAt": "2026-03-13T10:00:00Z",
    "updatedAt": "2026-03-13T10:00:00Z"
  }
]
 */

// Verifica se o arquivo tasks.json existe, caso contrário, cria um arquivo vazio
const tasksFileExists = fs.existsSync("tasks.json");

if (!tasksFileExists) {
  fs.writeFileSync("tasks.json", JSON.stringify([]));
}

function loadTasks() {
    try {
        const data =  fs.readFileSync('tasks.json', 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Erro ao ler o arquivo de tarefas:\nArquivo corrompido ou totalmente em branco\n\nAjustando....')
        fs.writeFileSync("tasks.json", JSON.stringify([], null, 2));
        return []
    }
}

// Variaveis
const commands = process.argv[2];
const args = process.argv.slice(3); //Captura o restante dos argumentos (descrição da tarefa, id, etc.)
const tasks =  await loadTasks();

function findTaskIndex(id) {
  return tasks.findIndex((task) => task.id === id);
}

switch (commands) {
  case "add":
    const description = args[0]; // O que o usuário escreveu após 'add'

    if (!description) {
      console.error(
        'Por favor, forneça uma descrição para a tarefa. Exemplo: node index.js add "Comprar pão"',
      );
    } else {
      //Lógica do ID
      const newId = tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1;

      const newtask = {
        id: newId,
        description: String(description),
        status: "todo",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      tasks.push(newtask);
      fs.writeFileSync("tasks.json", JSON.stringify(tasks, null, 2));
      console.info(`Tarefa adicionada com sucesso! (ID: ${newtask.id})`);
    }
    break;
  case "list":
    if (args.length === 0) {
      console.info("Tarefas:");
      tasks.forEach((task) => {
        console.log(
          ` ID: ${task.id} | Descrição: ${task.description} | Status: ${task.status} |\n Criada em: ${task.createdAt} | Atualizada em: ${task.updatedAt}\n\n`,
        );
      });
      break;
    } else if (args.length === 1) {
      const statusFilter = args[0];

      switch (statusFilter) {
        case "todo":
          const filteredTasksTodo = tasks.filter(
            (task) => task.status === "todo",
          );
          console.info('Tarefas com status "Todo":');
          filteredTasksTodo.forEach((task) => {
            console.log(
              ` ID: ${task.id} | Descrição: ${task.description} | Status: ${task.status} |\n Criada em: ${task.createdAt} | Atualizada em: ${task.updatedAt}\n\n`,
            );
          });
          break;
        case "in-progress":
          const filteredTasksInProgress = tasks.filter(
            (task) => task.status === "in-progress",
          );
          console.info('Tarefas com status "In Progress":');
          filteredTasksInProgress.forEach((task) => {
            console.log(
              ` ID: ${task.id} | Descrição: ${task.description} | Status: ${task.status} |\n Criada em: ${task.createdAt} | Atualizada em: ${task.updatedAt}\n\n`,
            );
          });
          break;
        case "done":
          const filteredTasksDone = tasks.filter(
            (task) => task.status === "done",
          );
          console.info('Tarefas com status "Done":');
          filteredTasksDone.forEach((task) => {
            console.log(
              ` ID: ${task.id} | Descrição: ${task.description} | Status: ${task.status} |\n Criada em: ${task.createdAt} | Atualizada em: ${task.updatedAt}\n\n`,
            );
          });
          break;
        default:
          console.error(
            "Status inválido. Use: todo, in-progress ou done. Exemplo: node index.js list todo",
          );
          break
      }
      break
    }
  case "update":
    const idToUpdate = parseInt(args[0]);
    const newDescription = args[1];

    if (!idToUpdate || !newDescription) {
      console.error(
        'Por favor, forneça o ID da tarefa e a nova descrição. Exemplo: node index.js update 1 "Comprar leite"',
      );
    } else {
      const taskIndex = findTaskIndex(idToUpdate);
      if (taskIndex === -1) {
        console.error(
          `Tarefa com ID ${idToUpdate} não encontrada. Por favor, forneça um ID válido.`,
        );
        break;
      }
      tasks[taskIndex].description = newDescription;
      tasks[taskIndex].updatedAt = new Date().toISOString();
      fs.writeFileSync("tasks.json", JSON.stringify(tasks, null, 2));
      console.info(`Tarefa com ID ${idToUpdate} atualizada com sucesso!`);
    }
    break;
  case "delete":
    const idToDelete = parseInt(args[0]);
    const taskIndexToDelete = findTaskIndex(idToDelete);
    if (taskIndexToDelete === -1) {
      console.error(
        "Por favor, forneça um ID válido para deletar. Exemplo: node index.js delete 1",
      );
    } else {
      tasks.splice(taskIndexToDelete, 1);
      fs.writeFileSync("tasks.json", JSON.stringify(tasks, null, 2));
      console.info(`Tarefa com ID ${idToDelete} deletada com sucesso!`);
    }
    break;
  case "mark-in-progress":
    const id = parseInt(args[0]);
    const Index = findTaskIndex(id);
    if (Index === -1) {
      console.error(
        "Por favor, forneça um ID válido para marcar como em andamento. Exemplo: node index.js mark-in-progress 1",
      );
    } else {
      tasks[Index].status = "in-progress";
      tasks[Index].updatedAt = new Date().toISOString();
      fs.writeFileSync("tasks.json", JSON.stringify(tasks, null, 2));
      console.info(
        `Tarefa com ID ${id} marcada como "In Progress" com sucesso!`,
      );
    }
    break;
  case "mark-done":
    const idDone = parseInt(args[0]);
    const IndexDone = findTaskIndex(idDone);
    if (IndexDone === -1) {
      console.error(
        "Por favor, forneça um ID válido para marcar como concluída. Exemplo: node index.js mark-done 1",
      );
    } else {
      tasks[IndexDone].status = "done";
      tasks[IndexDone].updatedAt = new Date().toISOString();
      fs.writeFileSync("tasks.json", JSON.stringify(tasks, null, 2));
      console.info(`Tarefa com ID ${idDone} marcada como "Done" com sucesso!`);
    }
    break;
    case "--help":
        console.warn("\n ================ Task Tracer CLI =================");
        console.info("Comandos disponíveis:\n\n");
        console.info("1. add <descrição da tarefa> - Adiciona uma nova tarefa");
        console.info("2. list - Lista todas as tarefas");
        console.info(
        "3. list <status> - Lista tarefas filtradas por status (todo, in-progress, done)",
        );
        console.info(
        "3. update <id> <nova descrição> - Atualiza a descrição de uma tarefa",
        );
        console.info("4. delete <id> - Exclui uma tarefa");
        console.info("5. mark-in-progress <id> - Marca uma tarefa como em andamento");
        console.info("6. mark-done <id> - Marca uma tarefa como concluída\n\n");
        console.info(
        "Para executar um comando, use: node index.js <comando> [argumentos]",
        );
}
