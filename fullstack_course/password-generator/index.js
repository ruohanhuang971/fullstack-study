const genPassword = () => {
    const password1 = document.getElementById('password-el-1');
    const password2 = document.getElementById('password-el-2');

    password1.innerText = createRandomString(15);
    password2.innerText = createRandomString(15);
};

function createRandomString(length) {
    const chars =
        'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$^&*()-_=+[]{}|;:,<.>/?';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}
