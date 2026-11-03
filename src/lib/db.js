import Database from '@tauri-apps/plugin-sql';

let dbInstance = null;

export async function getDb() {
  if (!dbInstance) {
    dbInstance = await Database.load('sqlite:otica_local.db');
    
    await dbInstance.execute(`
      CREATE TABLE IF NOT EXISTS clients (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        telefone TEXT,
        cpf TEXT,
        email TEXT,
        data_nascimento TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS atendimentos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        client_id INTEGER,
        numero_atendimento INTEGER,
        data_atendimento TEXT,
        longe TEXT,
        perto TEXT,
        observacoes TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (client_id) REFERENCES clients (id) ON DELETE CASCADE
      );
    `);
  }
  return dbInstance;
}

export async function getClients() {
  const db = await getDb();
  return await db.select('SELECT * FROM clients ORDER BY nome ASC');
}

export async function getClientById(id) {
  const db = await getDb();
  const res = await db.select('SELECT * FROM clients WHERE id = ?', [id]);
  return res[0] || null;
}