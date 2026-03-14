import { taskRepository } from '../db/repository.js';

export const taskService = {
    add(description) {
        if (!description) {
            return console.error('Erro: Forneça uma descrição. Ex: node index.js add "Tarefa"');
        }

        const tasks = taskRepository.load();
        const newId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;

        const newTask = {
            id: newId,
            description: String(description),
            status: "todo",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        tasks.push(newTask);
        taskRepository.save(tasks);
        console.info(`Tarefa adicionada com sucesso! (ID: ${newTask.id})`);
    },

    list(statusFilter) {
        const tasks = taskRepository.load();
        const validStatuses = ["todo", "in-progress", "done"];

        if (statusFilter && !validStatuses.includes(statusFilter)) {
            return console.error("Status inválido. Use: todo, in-progress ou done.");
        }

        const filtered = statusFilter 
            ? tasks.filter(t => t.status === statusFilter) 
            : tasks;

        if (filtered.length === 0) {
            console.info("Nenhuma tarefa encontrada.");
            return;
        }

        console.info(statusFilter ? `Tarefas (${statusFilter}):` : "Todas as tarefas:");
        filtered.forEach(t => {
            console.log(`[${t.id}] ${t.description} | Status: ${t.status}`);
        });
    },

    update(id, newDescription) {
        if (!id || !newDescription) {
            return console.error('Erro: Forneça o ID e a nova descrição.');
        }

        const tasks = taskRepository.load();
        const index = tasks.findIndex(t => t.id === parseInt(id));

        if (index === -1) return console.error(`ID ${id} não encontrado.`);

        tasks[index].description = newDescription;
        tasks[index].updatedAt = new Date().toISOString();
        taskRepository.save(tasks);
        console.info(`Tarefa ${id} atualizada.`);
    },

    delete(id) {
        const tasks = taskRepository.load();
        const index = tasks.findIndex(t => t.id === parseInt(id));

        if (index === -1) return console.error(`Erro: ID ${id} não encontrado.`);

        tasks.splice(index, 1);
        taskRepository.save(tasks);
        console.info(`Tarefa ${id} removida.`);
    },

    updateStatus(id, newStatus) {
        const tasks = taskRepository.load();
        const index = tasks.findIndex(t => t.id === parseInt(id));

        if (index === -1) return console.error(`Erro: ID ${id} não encontrado.`);

        tasks[index].status = newStatus;
        tasks[index].updatedAt = new Date().toISOString();
        taskRepository.save(tasks);
        console.info(`Tarefa ${id} marcada como "${newStatus}".`);
    }
};