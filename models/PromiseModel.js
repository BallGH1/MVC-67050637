const db = require('./database');

class PromiseModel {
    // 1. ดึงคำสัญญาทั้งหมด (สำหรับหน้าแรก)
    static getAll() {
        return db.promises.map(p => {
            const politician = db.politicians.find(pol => pol.id === p.politicianId);
            return {
                ...p,
                politicianName: politician ? politician.name : "ไม่ระบุ",
                party: politician ? politician.party : "-"
            };
        }).sort((a, b) => new Date(a.dateAnnounced) - new Date(b.dateAnnounced)); // เรียงตามวันที่
    }

    // 2. ดึงรายละเอียดคำสัญญา + ประวัติ + ข้อมูลนักการเมือง (สำหรับหน้ารายละเอียด)
    static getById(id) {
        const promise = db.promises.find(p => p.id == id);
        if (!promise) return null;

        const updates = db.promiseUpdates.filter(u => u.promiseId == id);
        const politician = db.politicians.find(p => p.id === promise.politicianId);

        return {
            ...promise,
            updates,
            politician
        };
    }

    // 3. บันทึกความคืบหน้า (ตาม Business Rule ข้อ 4.3: เงียบหาย ห้ามอัปเดต)
    static addUpdate(promiseId, detail, updateDate, newStatus) {
        const promise = db.promises.find(p => p.id == promiseId);
        
        // เช็ค Business Rule: ถ้าสถานะเดิมคือ "เงียบหาย" ห้ามแก้ไข
        if (promise.status === 'เงียบหาย') {
            return { success: false, message: "คำสัญญานี้ถูกระบุว่าเงียบหาย ไม่สามารถอัปเดตได้" };
        }

        // บันทึกประวัติลงตาราง PromiseUpdates
        db.promiseUpdates.push({
            promiseId: parseInt(promiseId),
            updateDate: updateDate,
            detail: detail
        });

        // อัปเดตสถานะล่าสุดในตาราง Promises
        if (newStatus) {
            promise.status = newStatus;
        }

        return { success: true };
    }
}

module.exports = PromiseModel;