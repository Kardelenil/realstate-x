const ilanService = require('../src/services/ilanService');

describe('RealState-X - İş Mantığı ve Validasyon Testleri', () => {
    
    test('Boş başlık gönderildiğinde hata döndürmeli', () => {
        const res = ilanService.validate({ baslik: '', fiyat: 5000, sehir: 'İstanbul', tip: 'Kiralık' });
        expect(res).toBe('Başlık boş olamaz');
    });

    test('Negatif veya geçersiz fiyat girildiğinde hata döndürmeli', () => {
        const res = ilanService.validate({ baslik: 'Lüks Rezidans', fiyat: -500, sehir: 'İstanbul', tip: 'Kiralık' });
        expect(res).toBe('Geçerli bir fiyat giriniz');
    });

    test('Şehir bilgisi boş bırakıldığında hata döndürmeli', () => {
        const res = ilanService.validate({ baslik: 'Lüks Rezidans', fiyat: 15000, sehir: '', tip: 'Satılık' });
        expect(res).toBe('Şehir boş olamaz');
    });

    test('Tüm alanlar doğru girildiğinde validasyon null (başarılı) dönmeli', () => {
        const res = ilanService.validate({ baslik: 'Güzel Ev', fiyat: 25000, sehir: 'İstanbul', tip: 'Satılık' });
        expect(res).toBeNull();
    });
});