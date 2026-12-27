import Database from '@tauri-apps/plugin-sql';

let dbPromise;

export function getDb() {
  if (!dbPromise) {
    dbPromise = openDb().catch((error) => {
      dbPromise = undefined;
      throw error;
    });
  }

  return dbPromise;
}

async function openDb() {
  const database = await Database.load('sqlite:otica_local.db');

  await database.execute(`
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
  return database;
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

export async function addClient(client) {
  const db = await getDb();
  const result = await db.execute(
    'INSERT INTO clients (nome, telefone, cpf, email, data_nascimento) VALUES (?, ?, ?, ?, ?)',
    [client.nome, client.telefone, client.cpf, client.email, client.data_nascimento]
  );
  return result;
}

export async function getAtendimentosByClient(clientId) {
  const db = await getDb();
  return await db.select('SELECT * FROM atendimentos WHERE client_id = ? ORDER BY id DESC', [clientId]);
}

export async function addAtendimento(atendimento) {
  const db = await getDb();
  const result = await db.execute(
    'INSERT INTO atendimentos (client_id, numero_atendimento, data_atendimento, longe, perto, observacoes) VALUES (?, ?, ?, ?, ?, ?)',
    [atendimento.client_id, atendimento.numero_atendimento, atendimento.data_atendimento, atendimento.longe, atendimento.perto, atendimento.observacoes]
  );
  return result;
}