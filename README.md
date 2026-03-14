# Task-Tracer-CLI

Um rastreador de tarefas simples e eficiente via linha de comando, com salvamento de dados em arquivo JSON. Desenvolvido para usuários que preferem gerenciar tarefas diretamente no terminal, sem dependências de interfaces gráficas ou aplicações externas.

## Problema que Resolve

O Task-Tracer-CLI resolve o desafio de gerenciar tarefas pessoais ou profissionais de forma rápida e acessível diretamente no terminal. Ideal para desenvolvedores, profissionais de TI e qualquer pessoa que trabalha em ambientes de linha de comando, permitindo adicionar, atualizar, excluir e rastrear o status de tarefas sem sair do fluxo de trabalho. Elimina a necessidade de ferramentas externas ou interfaces complexas, promovendo produtividade e foco.

## Metodologias e Princípios

Este projeto adota boas práticas de desenvolvimento para garantir código sustentável e escalável:

- **Clean Code**: Código legível, com nomes descritivos, funções pequenas e responsabilidades claras. Evita duplicação (princípio DRY - Don't Repeat Yourself) e mantém simplicidade.
- **Clean Architecture**: Separação de responsabilidades em camadas distintas:
  - **Camada de Apresentação** (index.js): Interface de linha de comando, responsável por interpretar argumentos e delegar ações.
  - **Camada de Serviço** (services/tasks.services.js): Lógica de negócio, validações e operações sobre tarefas.
  - **Camada de Dados** (db/repository.js): Persistência de dados, isolando operações de leitura/escrita do JSON.

## Arquitetura do Projeto

```
Task-Tracer-CLI/
├── index.js                 # Ponto de entrada CLI
├── package.json             # Dependências e scripts
├── tasks.json               # Arquivo de dados (gerado automaticamente)
├── db/
│   └── repository.js        # Camada de acesso a dados
└── services/
    └── tasks.services.js    # Lógica de negócio
```

## Como Executar

### Pré-requisitos
- Node.js instalado (versão 14 ou superior)

### Instalação
1. Clone o repositório:
   ```bash
   git clone https://github.com/CaioEmanuelDev/Task-Tracer-CLI.git
   cd Task-Tracer-CLI
   ```

2. Instale as dependências:
   ```bash
   npm install
   # ou
   pnpm install
   ```

3. Execute o aplicativo:
   ```bash
   node index.js --help
   ```

## Lista de Comandos

| Comando | Descrição | Exemplo |
|---------|-----------|---------|
| `add <descrição>` | Adiciona uma nova tarefa com status "todo" | `node index.js add "Comprar pão"` |
| `list` | Lista todas as tarefas | `node index.js list` |
| `list <status>` | Lista tarefas filtradas por status (todo, in-progress, done) | `node index.js list todo` |
| `update <id> <nova descrição>` | Atualiza a descrição de uma tarefa | `node index.js update 1 "Comprar leite"` |
| `delete <id>` | Exclui uma tarefa | `node index.js delete 1` |
| `mark-in-progress <id>` | Marca uma tarefa como em andamento | `node index.js mark-in-progress 1` |
| `mark-done <id>` | Marca uma tarefa como concluída | `node index.js mark-done 1` |
| `--help` | Exibe a ajuda com todos os comandos | `node index.js --help` |

### Notas
- IDs são gerados automaticamente e são únicos.
- O arquivo `tasks.json` é criado automaticamente na primeira execução.
- Todas as operações atualizam os campos `createdAt` e `updatedAt` automaticamente.

## Links Úteis

- [Roadmap.sh - Task Tracker Project](https://roadmap.sh/projects/task-tracker)
- [GitHub Repository](https://github.com/CaioEmanuelDev/Task-Tracer-CLI)

