async function register(req, res) {
    res.send('Register');
}

async function login(req, res) {
    res.send('Login');
}

module.exports = {
    register,
    login
};