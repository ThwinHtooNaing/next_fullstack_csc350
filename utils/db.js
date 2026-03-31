const mysql = require('mysql2')
export const mysqlPool = mysql.createConnection({
    host: 'localhost',
    user:'u6805365',
    password:'6805365',
    database:'u6805365_csc350'
})