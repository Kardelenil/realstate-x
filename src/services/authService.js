const db = require('../config/database');
const bcrypt = require('bcryptjs');
const jsonwebtoken = require('jsonwebtoken');

const JWT_SECRET = 'arel_SAD_2026_secret_key';

class AuthService {
    async register(email, sifre) {
        if (!email || !sifre) throw new Error('Email ve şifre zorunludur.');
        
        const salt = bcrypt.genSaltSync(10);
        const hashSifre = bcrypt.hashSync(sifre, salt);

        try {
            const result = await db.runAsync("INSERT INTO kullanicilar (email, sifre) VALUES (?, ?)", [email, hashSifre]);
            return { id: result.lastID, email };
        } catch (err) {
            if (err.message.includes('UNIQUE')) {
                throw new Error('Bu email adresi zaten kayıtlı.');
            }
            throw err;
        }
    }

    async login(email, sifre) {
        if (!email || !sifre) throw new Error('Email ve şifre zorunludur.');

        const user = await db.getAsync("SELECT * FROM kullanicilar WHERE email = ?", [email]);
        if (!user) throw new Error('Kullanıcı bulunamadı.');

        const sifreDogru = bcrypt.compareSync(sifre, user.sifre);
        if (!sifreDogru) throw new Error('Hatalı şifre girdiniz.');

        const token = jsonwebtoken.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1h' });
        return { token, email: user.email };
    }
}

module.exports = new AuthService();