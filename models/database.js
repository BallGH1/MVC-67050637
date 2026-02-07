//Politicians (นักการเมือง)
let politicians = [
    { id: "10000001", name: "นาย ณัฐพงษ์ เรืองปัญญาวุฒิ.", party: "พรรคประชาชน" },
    { id: "20000002", name: "นาย อนุทิน ชาญวีรกูล.", party: "พรรคภูมิใจไทย" },
    { id: "30000003", name: "นาย จุลพันธ์ อมรวิวัฒน์", party: "พรรคเพื่อไทย" },
    { id: "40000004", name: "นาย อภิสิทธิ์ เวชชาชีวะ.", party: "พรรคประชาธิปัตย์" },
    { id: "50000005", name: "นาย พี่เต้.", party: "พรรคทางเลือกใหม่" }
];

//Campaigns (การหาเสียง)
let campaigns = [
    { id: "C001", year: 2026, constituency: "กทม. เขต 1" },
    { id: "C002", year: 2026, constituency: "เชียงใหม่ เขต 1" }
];

//Promises (คําสัญญา)
let promises = [
    { id: 1, politicianId: "10000001", description: "รถเมล์ฟรีตลอดชีพ", dateAnnounced: "2026-01-15", status: "กำลังดำเนินการ" },
    { id: 2, politicianId: "10000001", description: "ลดค่าไฟ 50%", dateAnnounced: "2026-01-20", status: "ยังไม่เริ่ม" },
    { id: 3, politicianId: "20000002", description: "ถมทะเลสร้างเมืองใหม่", dateAnnounced: "2026-01-21", status: "เงียบหาย" },
    { id: 4, politicianId: "50000005", description: "พื้นฟูไดโนเสาร์", dateAnnounced: "2026-01-22", status: "ยังไม่เริ่ม" },
    { id: 5, politicianId: "50000005", description: "ส่งเสริมการเติมเกม 2000 ต่อปี", dateAnnounced: "2026-01-23", status: "กำลังดำเนินการ" },
    { id: 6, politicianId: "10000001", description: "สวัสดิการเด็ก", dateAnnounced: "2026-01-24", status: "กำลังดำเนินการ" },
    { id: 7, politicianId: "30000003", description: "ลดภาระค่ารักษาพยาบาลของประชาชน", dateAnnounced: "2026-01-25", status: "ยังไม่เริ่ม" },
    { id: 8, politicianId: "40000004", description: "หายจนเงิน", dateAnnounced: "2026-02-01", status: "ยังไม่เริ่ม" },
    { id: 9, politicianId: "30000003", description: "แจกเงิน 10000 บาท", dateAnnounced: "2026-02-02", status: "เงียบหาย" },
    { id: 10, politicianId: "10000001", description: "ไทยไม่เทา", dateAnnounced: "2026-02-03", status: "กำลังดำเนินการ" },

];

//PromiseUpdates (ความคืบหน้า)
let promiseUpdates = [
    { promiseId: 1, updateDate: "2026-02-01", detail: "ยื่นเรื่องเข้าสภาแล้ว" },
    { promiseId: 1, updateDate: "2026-02-05", detail: "รออนุมัติงบประมาณ" }
];

// ส่งออกตัวแปรเพื่อให้ Controller เรียกใช้
module.exports = {
    politicians,
    campaigns,
    promises,
    promiseUpdates
};