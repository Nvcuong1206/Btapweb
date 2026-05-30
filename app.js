const express = require('express');
const db = require('./db');
const app = express();

app.use(express.json()); 

app.get('/students', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM STUDENT');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/students', async (req, res) => {
    const { SID, SNAME, EMAIL, Tutor_Id } = req.body;
    try {
        await db.query('INSERT INTO STUDENT (SID, SNAME, EMAIL, Tutor_Id) VALUES (?, ?, ?, ?)', 
        [SID, SNAME, EMAIL, Tutor_Id]);
        res.status(201).json({ message: "Thêm sinh viên thành công!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/students/:id', async (req, res) => {
    const { SNAME, EMAIL } = req.body;
    const { id } = req.params;
    try {
        await db.query('UPDATE STUDENT SET SNAME = ?, EMAIL = ? WHERE SID = ?', [SNAME, EMAIL, id]);
        res.json({ message: "Cập nhật thành công!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/students/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM STUDENT WHERE SID = ?', [id]);
        res.json({ message: "Đã xóa sinh viên!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server đang chạy tại: http://localhost:${PORT}`);
});