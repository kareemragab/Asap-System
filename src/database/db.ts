import SQLite from 'react-native-sqlite-storage';

SQLite.DEBUG(false);
SQLite.enablePromise(true);

const database_name = 'InventorySales.db';
const database_version = '1.0';
const database_displayname = 'Inventory Sales Database';
const database_size = 200000;

let db: SQLite.SQLiteDatabase;

export const getDBConnection = async (): Promise<SQLite.SQLiteDatabase> => {
  if (db) {
    return db;
  }

  try {
    db = await SQLite.openDatabase(
      database_name,
      database_version,
      database_displayname,
      database_size
    );
    console.log('Database connected successfully');
    return db;
  } catch (error) {
    console.error('Error connecting to database:', error);
    throw error;
  }
};

export const createTables = async () => {
  try {
    const db = await getDBConnection();

    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS categories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        category_id INTEGER NOT NULL,
        price REAL NOT NULL,
        quantity INTEGER NOT NULL DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (category_id) REFERENCES categories (id) ON DELETE CASCADE
      );
    `);

    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS customers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        phone TEXT NOT NULL,
        email TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS invoices (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        invoice_number TEXT NOT NULL UNIQUE,
        customer_id INTEGER NOT NULL,
        invoice_date TEXT NOT NULL,
        subtotal REAL NOT NULL,
        vat_amount REAL NOT NULL,
        total_due REAL NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (customer_id) REFERENCES customers (id) ON DELETE RESTRICT
      );
    `);
    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS invoice_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        invoice_id INTEGER NOT NULL,
        item_id INTEGER NOT NULL,
        quantity INTEGER NOT NULL,
        price REAL NOT NULL,
        extended_amount REAL NOT NULL,
        FOREIGN KEY (invoice_id) REFERENCES invoices (id) ON DELETE CASCADE,
        FOREIGN KEY (item_id) REFERENCES items (id) ON DELETE RESTRICT
      );
    `);

    console.log('All tables created successfully');
    await seedInitialData();
  } catch (error) {
    console.error('Error creating tables:', error);
    throw error;
  }
};

const seedInitialData = async () => {
  try {
    const db = await getDBConnection();
    const [userResult] = await db.executeSql('SELECT COUNT(*) as count FROM users');
    const userCount = userResult.rows.item(0).count;

    if (userCount === 0) {
      // Create default user
      await db.executeSql(
        'INSERT INTO users (email, password) VALUES (?, ?)',
        ['asap@gmail.com', 'admin123']
      );
      console.log('Default user created: asap@gmail.com / admin123');
    }

    const [catResult] = await db.executeSql('SELECT COUNT(*) as count FROM categories');
    const catCount = catResult.rows.item(0).count;

    if (catCount === 0) {
      const categories = ['Electronics', 'Furniture', 'Clothing', 'Food & Beverages', 'Stationery'];
      for (const category of categories) {
        await db.executeSql('INSERT INTO categories (name) VALUES (?)', [category]);
      }
      console.log('Default categories created');
    }
  } catch (error) {
    console.error('Error seeding initial data:', error);
  }
};

export const dropTables = async () => {
  try {
    const db = await getDBConnection();

    await db.executeSql('DROP TABLE IF EXISTS invoice_items');
    await db.executeSql('DROP TABLE IF EXISTS invoices');
    await db.executeSql('DROP TABLE IF EXISTS items');
    await db.executeSql('DROP TABLE IF EXISTS categories');
    await db.executeSql('DROP TABLE IF EXISTS customers');
    await db.executeSql('DROP TABLE IF EXISTS users');

    console.log('All tables dropped successfully');
  } catch (error) {
    console.error('Error dropping tables:', error);
    throw error;
  }
};

export const closeDatabase = async () => {
  if (db) {
    await db.close();
    console.log('Database closed');
  }
};
