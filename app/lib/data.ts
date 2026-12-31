import postgres from 'postgres';
import {
  CustomerField,
  CustomersTableType,
  InvoiceForm,
  InvoicesTable,
  LatestInvoiceRaw,
  Revenue,
  CadetsTable,
  ClassificationTrackingTableType
} from './definitions';
import { formatCurrency } from './utils';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

const allowedTables = [
  'first-class-flying-ops',
  'first-class-iet',
  'first-class-radio',
  'first-class-map-reading',
  'leading-airmanship',
  'leading-basic-nav',
  'leading-principles-of-flight',
  'senior-airframes',
  'senior-air-nav',
  'senior-air-power',
  'senior-aircraft-handling',
  'senior-jet-engines',
  'senior-military-air-systems',
  'senior-pilot-nav',
  'senior-piston-engines',
  'senior-radio-and-radar',
  'senior-rocketry',
  'senior-satellite-and-data',
  'new-intake'
];

export async function fetchRevenue() {
  try {
    // Artificially delay a response for demo purposes.
    // Don't do this in production :)

    // console.log('Fetching revenue data...');
    // await new Promise((resolve) => setTimeout(resolve, 3000));

    const data = await sql<Revenue[]>`SELECT * FROM revenue`;

    // console.log('Data fetch completed after 3 seconds.');

    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch revenue data.');
  }
}

export async function fetchLatestInvoices() {
  try {
    const data = await sql<LatestInvoiceRaw[]>`
      SELECT invoices.amount, customers.name, customers.image_url, customers.email, invoices.id
      FROM invoices
      JOIN customers ON invoices.customer_id = customers.id
      ORDER BY invoices.date DESC
      LIMIT 5`;

    const latestInvoices = data.map((invoice) => ({
      ...invoice,
      amount: formatCurrency(invoice.amount),
    }));
    return latestInvoices;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch the latest invoices.');
  }
}

export async function fetchCardData() {
  try {
    // You can probably combine these into a single SQL query
    // However, we are intentionally splitting them to demonstrate
    // how to initialize multiple queries in parallel with JS.
    const invoiceCountPromise = sql`SELECT COUNT(*) FROM invoices`;
    const customerCountPromise = sql`SELECT COUNT(*) FROM customers`;
    const invoiceStatusPromise = sql`SELECT
         SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) AS "paid",
         SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END) AS "pending"
         FROM invoices`;

    const data = await Promise.all([
      invoiceCountPromise,
      customerCountPromise,
      invoiceStatusPromise,
    ]);

    const numberOfInvoices = Number(data[0][0].count ?? '0');
    const numberOfCustomers = Number(data[1][0].count ?? '0');
    const totalPaidInvoices = formatCurrency(data[2][0].paid ?? '0');
    const totalPendingInvoices = formatCurrency(data[2][0].pending ?? '0');

    return {
      numberOfCustomers,
      numberOfInvoices,
      totalPaidInvoices,
      totalPendingInvoices,
    };
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch card data.');
  }
}

export async function fetchClassificationCardData() {
  try {
    const data = await sql`
      SELECT
        classification_id,
        COUNT(*) AS total
      FROM cadets
      WHERE classification_id BETWEEN 1 AND 6
      GROUP BY classification_id
      ORDER BY classification_id
    `;

    const counts = Object.fromEntries(
      data.map((row) => [
        Number(row.classification_id),
        Number(row.total),
      ])
    );

    return {
      totalFirstClass: counts[2] ?? 0,
      totalLeading: counts[3] ?? 0,
      totalSenior: counts[4] ?? 0,
      totalMaster: counts[5] ?? 0,
    };
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch classification card data.');
  }
}


const ITEMS_PER_PAGE = 6;
export async function fetchFilteredInvoices(
  query: string,
  currentPage: number,
) {
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;

  try {
    const invoices = await sql<InvoicesTable[]>`
      SELECT
        invoices.id,
        invoices.amount,
        invoices.date,
        invoices.status,
        customers.name,
        customers.email,
        customers.image_url
      FROM invoices
      JOIN customers ON invoices.customer_id = customers.id
      WHERE
        customers.name ILIKE ${`%${query}%`} OR
        customers.email ILIKE ${`%${query}%`} OR
        invoices.amount::text ILIKE ${`%${query}%`} OR
        invoices.date::text ILIKE ${`%${query}%`} OR
        invoices.status ILIKE ${`%${query}%`}
      ORDER BY invoices.date DESC
      LIMIT ${ITEMS_PER_PAGE} OFFSET ${offset}
    `;

    return invoices;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch invoices.');
  }
}

export async function fetchFilteredCadets(
  query: string,
  currentPage: number,
) {
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;

  try {
    const cadets = await sql<CadetsTable[]>`
      SELECT
        cadets.id,
        cadets.cin,
        cadets.firstname,
        cadets.lastname,
        cadets.rank,
        classifications.classification
      FROM cadets
      JOIN classifications ON cadets.classification_id = classifications.id
      WHERE
        cadets.firstname ILIKE ${`%${query}%`} OR
        cadets.lastname ILIKE ${`%${query}%`}
      ORDER BY cadets.lastname DESC
      LIMIT ${ITEMS_PER_PAGE} OFFSET ${offset}
    `;

    return cadets;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch cadets.');
  }
}

export async function fetchInvoicesPages(query: string) {
  try {
    const data = await sql`SELECT COUNT(*)
    FROM invoices
    JOIN customers ON invoices.customer_id = customers.id
    WHERE
      customers.name ILIKE ${`%${query}%`} OR
      customers.email ILIKE ${`%${query}%`} OR
      invoices.amount::text ILIKE ${`%${query}%`} OR
      invoices.date::text ILIKE ${`%${query}%`} OR
      invoices.status ILIKE ${`%${query}%`}
  `;

    const totalPages = Math.ceil(Number(data[0].count) / ITEMS_PER_PAGE);
    return totalPages;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch total number of invoices.');
  }
}

export async function fetchCadetsPages(query: string) {
  try {
    const data = await sql`SELECT COUNT(*)
    FROM cadets
    WHERE
      cadets.firstname ILIKE ${`%${query}%`} OR
      cadets.lastname ILIKE ${`%${query}%`}
  `;

    const totalPages = Math.ceil(Number(data[0].count) / ITEMS_PER_PAGE);
    return totalPages;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch total number of cadets.');
  }
}

export async function fetchNotifications() {
  try {
    const notifications = await sql`SELECT *, users.name as sentbyname
    FROM notifications
    JOIN users ON notifications.sentby = users.id
    WHERE
      notifications.completed = false
  `;

    return notifications;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch notifications.');
  }
}

export async function fetchInvoiceById(id: string) {
  try {
    const data = await sql<InvoiceForm[]>`
      SELECT
        invoices.id,
        invoices.customer_id,
        invoices.amount,
        invoices.status
      FROM invoices
      WHERE invoices.id = ${id};
    `;

    const invoice = data.map((invoice) => ({
      ...invoice,
      // Convert amount from cents to dollars
      amount: invoice.amount / 100,
    }));

    return invoice[0];
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch invoice.');
  }
}

export async function fetchCustomers() {
  try {
    const customers = await sql<CustomerField[]>`
      SELECT
        id,
        name
      FROM customers
      ORDER BY name ASC
    `;

    return customers;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function fetchFilteredCustomers(query: string) {
  try {
    const data = await sql<CustomersTableType[]>`
		SELECT
		  customers.id,
		  customers.name,
		  customers.email,
		  customers.image_url,
		  COUNT(invoices.id) AS total_invoices,
		  SUM(CASE WHEN invoices.status = 'pending' THEN invoices.amount ELSE 0 END) AS total_pending,
		  SUM(CASE WHEN invoices.status = 'paid' THEN invoices.amount ELSE 0 END) AS total_paid
		FROM customers
		LEFT JOIN invoices ON customers.id = invoices.customer_id
		WHERE
		  customers.name ILIKE ${`%${query}%`} OR
        customers.email ILIKE ${`%${query}%`}
		GROUP BY customers.id, customers.name, customers.email, customers.image_url
		ORDER BY customers.name ASC
	  `;

    const customers = data.map((customer) => ({
      ...customer,
      total_pending: formatCurrency(customer.total_pending),
      total_paid: formatCurrency(customer.total_paid),
    }));

    return customers;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch customer table.');
  }
}

function getLevelNumber(level: string) {
  switch (level) {
    case "first-class":
      return sql`= 2`;
    case "leading":
      return sql`= 3`;
    case "senior":
      return sql`>= 4`;
    default:
      throw new Error("Invalid classification level");
  }
}

export async function updateClassificationTracking(
  level: string,
  lesson: string,
  cadet_id: number,
  column: string,
  value: boolean,
) {
  const tableName = `${level}-${lesson}`;

  if (!allowedTables.includes(tableName)) {
    throw new Error('Invalid table name');
  }

  const result = await sql`
    UPDATE ${sql(tableName)}
    SET ${sql(column)} = ${value}
    WHERE cadet_id = ${cadet_id}
    RETURNING ${sql(column)}
  `;

  if (result.length === 0) {
    throw new Error('No cadet record was updated');
  }
  
  return result[0][column] as boolean;
}

export async function updateNewIntakeTracking(
  cadet_id: number,
  column: string,
  value: boolean,
) {
  const tableName = 'new-intake';

  const result = await sql`
    UPDATE ${sql(tableName)}
    SET ${sql(column)} = ${value}
    WHERE cadet_id = ${cadet_id}
    RETURNING ${sql(column)}
  `;

  if (result.length === 0) {
    throw new Error('No cadet record was updated');
  }
  
  return result[0][column] as boolean;
}

export async function fetchClassificationsTracking(
  level: string,
  lesson: string,
) {
  try {
    const tableName = `${level}-${lesson}`;

    const filter = getLevelNumber(level);

    if (!allowedTables.includes(tableName)) {
      throw new Error('Invalid table name');
    }

    const classificationsData =
      await sql<ClassificationTrackingTableType[]>`
        SELECT ${sql(tableName)}.*, cadets.firstname, cadets.lastname
        FROM ${sql(tableName)}
        LEFT JOIN cadets
          ON ${sql(tableName)}.cadet_id = cadets.id
        WHERE cadets.classification_id${filter}
        ORDER BY cadets.lastname ASC
      `;

    return classificationsData;

  } catch (err) {
    console.error('Database Error:', err);
    throw new Error(
      'Failed to fetch classifications table. ' + level + ' ' + lesson
    );
  }
}

export async function fetchNewIntakeTracking() {
  try {
    const tableName="new-intake";

    const classificationsData =
      await sql<ClassificationTrackingTableType[]>`
        SELECT ${sql(tableName)}.*, cadets.firstname, cadets.lastname
        FROM ${sql(tableName)}
        LEFT JOIN cadets
          ON ${sql(tableName)}.cadet_id = cadets.id
        WHERE cadets.classification_id = 1
        ORDER BY cadets.lastname ASC
      `;

    return classificationsData;

  } catch (err) {
    console.error('Database Error:', err);
    throw new Error(
      'Failed to fetch new intake table. '
    );
  }
}