Gruppenabgabe zum Kurs Multimedia im Netz
Dozentin: Johanna Pirker

Gruppenmitglieder:
Lucia (amtlich Ludwig) Günther
Elena Fisher
Arcana Hild
Lara Peters

Steps to launch
- create (local) mysql Server
- initialize mysql Server with tables and test data:
	- tables can be initialized with the sql-queries provided in database/db-setup.sql
	- test data can be initialized with the sql-queries provided in database/db-dump.sql
- set your sql-Server data (host, port, user, password, database), that is required for the sql-Server Connection in database/dbconnection.js
- launch the fischnet express.js application
- connect to http://localhost:3000 to see the website

Dependencies:

express
npm: https://www.npmjs.com/package/express
github: https://github.com/expressjs/express

mysql
npm: https://www.npmjs.com/package/mysql
github: https://github.com/mysqljs/mysql

jsHashes
npm: https://www.npmjs.com/package/jshashes
github: https://github.com/h2non/jshashes