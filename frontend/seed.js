const axios = require('axios');

async function seed() {
    let token = '';
    try {
        const res = await axios.post('http://localhost:3000/api/auth/login', {
            email: 'admin@iinvite.kz',
            password: 'password123'
        });
        token = res.data.accessToken;
    } catch (e) {
        const res = await axios.post('http://localhost:3000/api/auth/register', {
            email: 'admin@iinvite.kz',
            password: 'password123',
            name: 'Admin'
        });
        token = res.data.accessToken;
    }

    const t1 = {
        name: "Звездная Ночь",
        slug: "starry-night-" + Date.now(),
        description: "Темный, элегантный дизайн с золотыми акцентами и мотивами ночного неба. Пригласительное премиум класса.",
        previewImageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800"
    };

    const t2 = {
        name: "Светлая Романтика",
        slug: "light-romance-" + Date.now(),
        description: "Мягкие светлые тона, утонченная типографика и акцент на важных деталях. Идеально для летней свадьбы.",
        previewImageUrl: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800"
    };

    await axios.post('http://localhost:3000/api/templates', t1, { headers: { Authorization: `Bearer ${token}` } });
    await axios.post('http://localhost:3000/api/templates', t2, { headers: { Authorization: `Bearer ${token}` } });
    console.log('Templates seeded successfully!');
}

seed().catch(err => {
    console.error(err.response ? err.response.data : err.message);
});
