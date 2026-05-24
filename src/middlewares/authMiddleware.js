const jsonwebtoken = require('jsonwebtoken');
const JWT_SECRET = 'arel_SAD_2026_secret_key';

module.exports = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Erişim engellendi. Token bulunamadı.' });
    }

    const token = authHeader.split(' ')[1];

    try {
        const verified = jsonwebtoken.verify(token, JWT_SECRET);
        req.user = verified; // Token içindeki kullanıcı bilgileri rütbe gibi isteğe eklenir
        next();
    } catch (err) {
        res.status(401).json({ error: 'Geçersiz veya süresi dolmuş token.' });
    }
};