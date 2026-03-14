import fs from 'fs';

const FILE = 'tasks.json';

export const taskRepository = {
    // Garante que o arquivo existe antes de qualquer operação
    init() {
        if (!fs.existsSync(FILE)) {
            fs.writeFileSync(FILE, JSON.stringify([], null, 2));
        }
    },

    load() {
        try {
            this.init();
            const data = fs.readFileSync(FILE, 'utf-8');
            return JSON.parse(data);
        } catch (error) {
            console.error('Arquivo corrompido. Resetando...');
            this.save([]);
            return [];
        }
    },

    save(tasks) {
        fs.writeFileSync(FILE, JSON.stringify(tasks, null, 2));
    }
};