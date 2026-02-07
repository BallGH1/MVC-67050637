global.isAdmin = global.isAdmin || false; 

exports.showLoginForm = (req, res) => {
    if (global.isAdmin) {
        return res.redirect('/dashboard');
    }
    res.render('login.html');
};

exports.login = (req, res) => {
    const { username, password } = req.body;

    // เช็ค User / Admin
    if (username === 'admin' && password === '1234') {
        global.isAdmin = true;  
        res.redirect('/dashboard');
    } else if (username === 'user' && password === '1234') {
        global.isAdmin = false; // เป็น User ธรรมดา (เข้าได้ แต่อัปเดตไม่ได้)
        res.redirect('/dashboard');
    } else {
        res.send("<script>alert('รหัสผิด!'); window.location='/';</script>");
    }
};
exports.logout = (req, res) => {
    global.isAdmin = false;
    res.redirect('/');
};