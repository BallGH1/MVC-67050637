const db = require('./database');

class PoliticianModel {
    // ดึงรายชื่อนักการเมืองทั้งหมด
    static getAll() {
        return db.politicians;
    }

    // ดึงข้อมูลนักการเมือง
    static getProfile(id) {
        const politician = db.politicians.find(p => p.id === id);
        if (!politician) return null;

        // ดึงคำสัญญาของคนนี้
        const myPromises = db.promises.filter(p => p.politicianId === id);

        return {
            ...politician,
            promises: myPromises
        };
    }
}

module.exports = PoliticianModel;