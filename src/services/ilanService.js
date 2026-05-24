const db = require('../config/database');

class IlanService {
    validate(data) {
        if (!data.baslik || data.baslik.trim() === '') return 'Başlık boş olamaz';
        if (!data.fiyat || isNaN(data.fiyat) || Number(data.fiyat) <= 0) return 'Geçerli bir fiyat giriniz';
        if (!data.sehir || data.sehir.trim() === '') return 'Şehir boş olamaz';
        return null;
    }

    // İZOLASYON: Sadece parametre olarak gelen kullaniciId ilanları döner
    async getAll(kullaniciId, search) {
        let query = "SELECT * FROM ilanlar WHERE kullanici_id = ?";
        let params = [kullaniciId];

        if (search) {
            query += " AND (baslik LIKE ? OR sehir LIKE ?)";
            params.push(`%${search}%`, `%${search}%`);
        }

        return await db.allAsync(query, params);
    }

    async create(kullaniciId, data) {
        const error = this.validate(data);
        if (error) throw new Error(error);
        
        const durum = data.durum || 'Aktif';

        const result = await db.runAsync(
            "INSERT INTO ilanlar (baslik, fiyat, sehir, tip, durum, kullanici_id) VALUES (?, ?, ?, ?, ?, ?)", 
            [data.baslik, data.fiyat, data.sehir, data.tip, durum, kullaniciId]
        );
        return { id: result.lastID, ...data, durum, kullanici_id: kullaniciId };
    }

    // İZOLASYON: Güncelleme koşulunda kullanici_id eşleşmesi zorunludur
    async update(id, kullaniciId, data) {
        const error = this.validate(data);
        if (error) throw new Error(error);

        const durum = data.durum || 'Aktif';

        const result = await db.runAsync(
            "UPDATE ilanlar SET baslik = ?, fiyat = ?, sehir = ?, tip = ?, durum = ? WHERE id = ? AND kullanici_id = ?",
            [data.baslik, data.fiyat, data.sehir, data.tip, durum, id, kullaniciId]
        );
        return result.changes; 
    }

    // İZOLASYON: Başka kullanıcının ilan id'si gönderilirse etkilenen satır sayısı 0 olur ve silmez
    async delete(id, kullaniciId) {
        const result = await db.runAsync("DELETE FROM ilanlar WHERE id = ? AND kullanici_id = ?", [id, kullaniciId]);
        return result.changes;
    }
}

module.exports = new IlanService();