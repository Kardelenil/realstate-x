const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, '../../emlak.db'), (err) => {
    if (err) console.error('Veritabanı bağlantı hatası:', err.message);
});

db.serialize(() => {
    // Veri izolasyonu ve ilişkisel bütünlük için Foreign Key desteğini açıyoruz
    db.run("PRAGMA foreign_keys = ON");

    // Kullanıcılar Tablosu
    db.run(`CREATE TABLE IF NOT EXISTS kullanicilar (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT NOT NULL UNIQUE,
        sifre TEXT NOT NULL
    )`);

    // Geliştirilmiş İlanlar Tablosu (durum sütunu eklendi)
    db.run(`CREATE TABLE IF NOT EXISTS ilanlar (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        baslik TEXT NOT NULL,
        fiyat REAL NOT NULL,
        sehir TEXT NOT NULL,
        tip TEXT NOT NULL,
        durum TEXT NOT NULL DEFAULT 'Aktif',
        kullanici_id INTEGER,
        FOREIGN KEY (kullanici_id) REFERENCES kullanicilar(id) ON DELETE CASCADE
    )`);
});

// Modern async/await yapısı için yardımcı söz dizimleri
db.runAsync = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        db.run(sql, params, function (err) {
            if (err) reject(err);
            else resolve({ lastID: this.lastID, changes: this.changes });
        });
    });
};

db.allAsync = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        db.all(sql, params, (err, rows) => {
            if (err) reject(err);
            else resolve(rows);
        });
    });
};

db.getAsync = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        db.get(sql, params, (err, row) => {
            if (err) reject(err);
            else resolve(row);
        });
    });
};

module.exports = db;