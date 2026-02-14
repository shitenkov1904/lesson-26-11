import express from 'express'
import { getPath } from './utils/getPath.js'
import { __dirname } from './utils/constants.js'
import fs from 'fs'

const port = 3000
const server = express()
const words = ['apple', 'banana', 'grape', 'orange', 'pineapple', 'strawberry'];


server.use('/styles', express.static('src/pages/styles'))
server.use('/scripts', express.static('src/pages/scripts'))

// server.use(express.static(path.join(__dirname, '../pages')))

server.get('/', (req, res) => {
	res.send('<h1>hello from express</h1>')
})

server.get('/about', (req, res) => {
	res.sendFile(getPath('about'))
})

server.get('/time', (req, res) => {
	const date = new Date();
	const formatteddate = `${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`
	res.send(formatteddate)
})

server.get('/home', (req, res) => {
	res.redirect('/')
})

server.get('/user/:id', async (req, res) => {
const userId = req.params.id;

    fs.readFile('src/pages/json/users.json', 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Ошибка сервера');
        }

        const users = JSON.parse(data); 

        if (userId === '1') {
            res.send(`<h1>Пользователь с id: ${1}</h1>
            <span>Name: ${users[0].name}</span>
			<span>Age: ${users[0].age}</span>
            `);
        } else {
            res.status(404).send(`Пользователя с таким id не существует ${typeof userId}`);
        }
    });
})

server.get('/search', (req, res) => {
    const query = req.query.query;

    if (!query) {
        return res.status(400).json({ error: 'неправельно введен параметр query' });
    }
    const results = words.filter(word => word.toLowerCase().includes(query.toLowerCase()));
    res.json({ results });
});

server.use((req, res) => {
	res.status(404).sendFile(getPath('404'))
})

server.listen(port, () => {
	console.log(`Server is listening port: ${port}`)
})
