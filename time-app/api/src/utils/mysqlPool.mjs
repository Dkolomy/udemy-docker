import mysql from 'mysql2'

const DATABASE = 'time_db'

const serverConfig = {
  host: 'mysql',
  port: 3306,
  user: 'root',
  password: 'password',
}

const CREATE_TIMES_TABLE_SQL = `CREATE TABLE IF NOT EXISTS times (
  id INT AUTO_INCREMENT PRIMARY KEY,
  time TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)`

const query = (connection, sql) =>
  new Promise((resolve, reject) => {
    connection.query(sql, (err, results) => {
      if (err) return reject(err)
      resolve(results)
    })
  })

const connect = (connection) =>
  new Promise((resolve, reject) => {
    connection.connect((err) => {
      if (err) return reject(err)
      resolve()
    })
  })

const end = (connection) =>
  new Promise((resolve, reject) => {
    connection.end((err) => {
      if (err) return reject(err)
      resolve()
    })
  })

const bootstrap = mysql.createConnection(serverConfig)

try {
  await connect(bootstrap)
  console.log('Connected to the MySQL server')

  await query(bootstrap, `CREATE DATABASE IF NOT EXISTS \`${DATABASE}\``)
  console.log(`Database ${DATABASE} is ready`)
} catch (err) {
  console.error('Failed to initialize MySQL database:', err.message)
  throw err
} finally {
  await end(bootstrap).catch(() => {})
}

const pool = mysql.createPool({
  ...serverConfig,
  connectionLimit: 100,
  database: DATABASE,
})

pool.getConnection((err, connection) => {
  if (err) {
    console.error('Failed to connect to the MySQL DB:', err.message)
    return
  }

  console.log('Connected to the MySQL DB - ID is ' + connection.threadId)

  connection.query(CREATE_TIMES_TABLE_SQL, (queryErr) => {
    if (queryErr) {
      console.error('Failed to create times table:', queryErr.message)
    } else {
      console.log('Times table was created')
    }
    connection.release()
  })
})

export default pool
