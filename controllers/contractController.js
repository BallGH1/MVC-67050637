const PromiseModel = require('../models/PromiseModel');
const PoliticianModel = require('../models/PoliticianModel');

//หน้าแสดงคำสัญญาทั้งหมด
exports.getAllContracts = (req, res) => {
    const data = PromiseModel.getAll();
    
    // ส่งตัวแปรไป
    res.render('contract.html', { promises: data });
};

// 2. หน้าแสดงรายละเอียด (contract-details.html)
exports.getContractDetail = (req, res) => {
    const id = req.params.id; // รับ id จาก URL
    const data = PromiseModel.getById(id);
    
    if (!data) return res.send("ไม่พบข้อมูลสัญญา");
    
    // ส่งข้อมูลไป  ตัวสัญญา, ประวัติ, และข้อมูลนักการเมือง
    res.render('contract-details.html', { 
        promise: data, 
        updates: data.updates,
        politician: data.politician
    });
};

// 3. หน้าเปิดฟอร์มอัปเดต (update.html)
exports.showUpdateForm = (req, res) => {
    const id = req.query.id; // รับ id จาก Link (เช่น ?id=1)
    const data = PromiseModel.getById(id);

    if (data.status === 'เงียบหาย') {
        return res.send("<h1>ไม่สามารถอัปเดตได้ เนื่องจากสถานะคือเงียบหาย</h1><a href='/'>กลับหน้าหลัก</a>");
    }

    res.render('update.html', { promise: data });
};

// 4. ฟังก์ชันบันทึกข้อมูล (เมื่อกดปุ่ม Submit จากหน้า update)
exports.processUpdate = (req, res) => {
    // รับค่าจากฟอร์ม
    const id = req.body.id;
    const date = req.body.date;
    const detail = req.body.detail;
    const status = req.body.status;
    
    // สั่ง Model ให้บันทึก
    PromiseModel.addUpdate(id, detail, date, status);
    
    //บันทึกเสร็จต้องกลับไปหน้ารายละเอียด
    res.redirect('/contract/' + id);
};

//หน้านักการเมือง
exports.getPolitician = (req, res) => {
    const id = req.params.id;
    const data = PoliticianModel.getProfile(id);
    
    if (!data) return res.send("ไม่พบนักการเมือง");

    // ส่งข้อมูลนักการเมือง และ คำสัญญาของเขา ไปแสดงผล
    res.render('politician.html', { 
        politician: data,
        promises: data.promises 
    });
};