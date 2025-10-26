import { getDBConnection } from './db';
import type {
  User,
  Category,
  Item,
  Customer,
  Invoice,
  InvoiceItem,
  DashboardSummary,
} from '../types';

// ============ User Operations ============
export const authenticateUser = async (
  email: string,
  password: string
): Promise<User | null> => {
  try {
    const db = await getDBConnection();
    const [result] = await db.executeSql(
      'SELECT * FROM users WHERE email = ? AND password = ?',
      [email, password]
    );

    if (result.rows.length > 0) {
      return result.rows.item(0);
    }
    return null;
  } catch (error) {
    console.error('Error authenticating user:', error);
    throw error;
  }
};

// ============ Category Operations ============
export const getAllCategories = async (): Promise<Category[]> => {
  try {
    const db = await getDBConnection();
    const [result] = await db.executeSql(
      'SELECT * FROM categories ORDER BY name ASC'
    );

    const categories: Category[] = [];
    for (let i = 0; i < result.rows.length; i++) {
      categories.push(result.rows.item(i));
    }
    return categories;
  } catch (error) {
    console.error('Error getting categories:', error);
    throw error;
  }
};

export const createCategory = async (name: string): Promise<number> => {
  try {
    const db = await getDBConnection();
    const [result] = await db.executeSql(
      'INSERT INTO categories (name) VALUES (?)',
      [name]
    );
    return result.insertId || 0;
  } catch (error) {
    console.error('Error creating category:', error);
    throw error;
  }
};

export const updateCategory = async (
  id: number,
  name: string
): Promise<void> => {
  try {
    const db = await getDBConnection();
    await db.executeSql('UPDATE categories SET name = ? WHERE id = ?', [
      name,
      id,
    ]);
  } catch (error) {
    console.error('Error updating category:', error);
    throw error;
  }
};

export const deleteCategory = async (id: number): Promise<void> => {
  try {
    const db = await getDBConnection();
    await db.executeSql('DELETE FROM categories WHERE id = ?', [id]);
  } catch (error) {
    console.error('Error deleting category:', error);
    throw error;
  }
};

// ============ Item Operations ============
export const getAllItems = async (): Promise<Item[]> => {
  try {
    const db = await getDBConnection();
    const [result] = await db.executeSql(`
      SELECT
        items.*,
        categories.name as category_name
      FROM items
      LEFT JOIN categories ON items.category_id = categories.id
      ORDER BY items.name ASC
    `);

    const items: Item[] = [];
    for (let i = 0; i < result.rows.length; i++) {
      items.push(result.rows.item(i));
    }
    return items;
  } catch (error) {
    console.error('Error getting items:', error);
    throw error;
  }
};

export const getItemsByCategory = async (
  categoryId: number
): Promise<Item[]> => {
  try {
    const db = await getDBConnection();
    const [result] = await db.executeSql(
      'SELECT * FROM items WHERE category_id = ? ORDER BY name ASC',
      [categoryId]
    );

    const items: Item[] = [];
    for (let i = 0; i < result.rows.length; i++) {
      items.push(result.rows.item(i));
    }
    return items;
  } catch (error) {
    console.error('Error getting items by category:', error);
    throw error;
  }
};

export const createItem = async (
  name: string,
  categoryId: number,
  price: number,
  quantity: number
): Promise<number> => {
  try {
    const db = await getDBConnection();
    const [result] = await db.executeSql(
      'INSERT INTO items (name, category_id, price, quantity) VALUES (?, ?, ?, ?)',
      [name, categoryId, price, quantity]
    );
    return result.insertId || 0;
  } catch (error) {
    console.error('Error creating item:', error);
    throw error;
  }
};

export const updateItem = async (
  id: number,
  name: string,
  categoryId: number,
  price: number,
  quantity: number
): Promise<void> => {
  try {
    const db = await getDBConnection();
    await db.executeSql(
      'UPDATE items SET name = ?, category_id = ?, price = ?, quantity = ? WHERE id = ?',
      [name, categoryId, price, quantity, id]
    );
  } catch (error) {
    console.error('Error updating item:', error);
    throw error;
  }
};

export const deleteItem = async (id: number): Promise<void> => {
  try {
    const db = await getDBConnection();
    await db.executeSql('DELETE FROM items WHERE id = ?', [id]);
  } catch (error) {
    console.error('Error deleting item:', error);
    throw error;
  }
};

export const updateItemQuantity = async (
  itemId: number,
  quantityChange: number
): Promise<void> => {
  try {
    const db = await getDBConnection();
    await db.executeSql(
      'UPDATE items SET quantity = quantity + ? WHERE id = ?',
      [quantityChange, itemId]
    );
  } catch (error) {
    console.error('Error updating item quantity:', error);
    throw error;
  }
};

// ============ Customer Operations ============
export const getAllCustomers = async (): Promise<Customer[]> => {
  try {
    const db = await getDBConnection();
    const [result] = await db.executeSql(
      'SELECT * FROM customers ORDER BY name ASC'
    );

    const customers: Customer[] = [];
    for (let i = 0; i < result.rows.length; i++) {
      customers.push(result.rows.item(i));
    }
    return customers;
  } catch (error) {
    console.error('Error getting customers:', error);
    throw error;
  }
};

export const createCustomer = async (
  name: string,
  phone: string,
  email?: string
): Promise<number> => {
  try {
    const db = await getDBConnection();
    const [result] = await db.executeSql(
      'INSERT INTO customers (name, phone, email) VALUES (?, ?, ?)',
      [name, phone, email || null]
    );
    return result.insertId || 0;
  } catch (error) {
    console.error('Error creating customer:', error);
    throw error;
  }
};

export const updateCustomer = async (
  id: number,
  name: string,
  phone: string,
  email?: string
): Promise<void> => {
  try {
    const db = await getDBConnection();
    await db.executeSql(
      'UPDATE customers SET name = ?, phone = ?, email = ? WHERE id = ?',
      [name, phone, email || null, id]
    );
  } catch (error) {
    console.error('Error updating customer:', error);
    throw error;
  }
};

export const deleteCustomer = async (id: number): Promise<void> => {
  try {
    const db = await getDBConnection();
    await db.executeSql('DELETE FROM customers WHERE id = ?', [id]);
  } catch (error) {
    console.error('Error deleting customer:', error);
    throw error;
  }
};

// ============ Invoice Operations ============
export const getAllInvoices = async (): Promise<Invoice[]> => {
  try {
    const db = await getDBConnection();
    const [result] = await db.executeSql(`
      SELECT
        invoices.*,
        customers.name as customer_name
      FROM invoices
      LEFT JOIN customers ON invoices.customer_id = customers.id
      ORDER BY invoices.created_at DESC
    `);

    const invoices: Invoice[] = [];
    for (let i = 0; i < result.rows.length; i++) {
      invoices.push(result.rows.item(i));
    }
    return invoices;
  } catch (error) {
    console.error('Error getting invoices:', error);
    throw error;
  }
};

export const getInvoiceItems = async (
  invoiceId: number
): Promise<InvoiceItem[]> => {
  try {
    const db = await getDBConnection();
    const [result] = await db.executeSql(
      `SELECT
        invoice_items.*,
        items.name as item_name
      FROM invoice_items
      LEFT JOIN items ON invoice_items.item_id = items.id
      WHERE invoice_items.invoice_id = ?`,
      [invoiceId]
    );

    const invoiceItems: InvoiceItem[] = [];
    for (let i = 0; i < result.rows.length; i++) {
      invoiceItems.push(result.rows.item(i));
    }
    return invoiceItems;
  } catch (error) {
    console.error('Error getting invoice items:', error);
    throw error;
  }
};

export const generateInvoiceNumber = async (): Promise<string> => {
  try {
    const db = await getDBConnection();
    const [result] = await db.executeSql(
      'SELECT COUNT(*) as count FROM invoices'
    );
    const count = result.rows.item(0).count;
    return `INV-${String(count + 1).padStart(5, '0')}`;
  } catch (error) {
    console.error('Error generating invoice number:', error);
    throw error;
  }
};

export const createInvoice = async (
  customerId: number,
  invoiceDate: string,
  subtotal: number,
  vatAmount: number,
  totalDue: number,
  lineItems: Array<{
    item_id: number;
    quantity: number;
    price: number;
    extended_amount: number;
  }>
): Promise<number> => {
  try {
    const db = await getDBConnection();
    const invoiceNumber = await generateInvoiceNumber();
    await db.executeSql('BEGIN TRANSACTION');

    try {
      const [invoiceResult] = await db.executeSql(
        `INSERT INTO invoices
        (invoice_number, customer_id, invoice_date, subtotal, vat_amount, total_due)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [invoiceNumber, customerId, invoiceDate, subtotal, vatAmount, totalDue]
      );

      const invoiceId = invoiceResult.insertId || 0;

      for (const item of lineItems) {
        await db.executeSql(
          `INSERT INTO invoice_items
          (invoice_id, item_id, quantity, price, extended_amount)
          VALUES (?, ?, ?, ?, ?)`,
          [
            invoiceId,
            item.item_id,
            item.quantity,
            item.price,
            item.extended_amount,
          ]
        );
        await db.executeSql(
          'UPDATE items SET quantity = quantity - ? WHERE id = ?',
          [item.quantity, item.item_id]
        );
      }

      await db.executeSql('COMMIT');
      return invoiceId;
    } catch (error) {
      await db.executeSql('ROLLBACK');
      throw error;
    }
  } catch (error) {
    console.error('Error creating invoice:', error);
    throw error;
  }
};

// ============ Dashboard Operations ============
export const getDashboardSummary = async (): Promise<DashboardSummary> => {
  try {
    const db = await getDBConnection();

    const [itemsResult] = await db.executeSql(
      'SELECT COUNT(*) as count FROM items'
    );
    const [invoicesResult] = await db.executeSql(
      'SELECT COUNT(*) as count FROM invoices'
    );
    const [customersResult] = await db.executeSql(
      'SELECT COUNT(*) as count FROM customers'
    );

    return {
      totalItems: itemsResult.rows.item(0).count,
      totalInvoices: invoicesResult.rows.item(0).count,
      totalCustomers: customersResult.rows.item(0).count,
    };
  } catch (error) {
    console.error('Error getting dashboard summary:', error);
    throw error;
  }
};
