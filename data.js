export const data = {
    bride: {
        L: {
            id: 1,
            name: 'Syauqi Hadami',
            child: 'Putra ke 1',
            father: 'Nedi',
            mother: 'Maria Ulfa',
            image: './src/assets/images/cowo1.png'
        },
        P: {
            id: 2,
            name: 'Risma Yanti',
            child: 'Putri ke 2',
            father: 'Bapa',
            mother: 'Wati',
            image: './src/assets/images/cewe1.png'
        },

        couple: './src/assets/images/couple.png'
    },

    time: {
        marriage: {
            year: '2026',
            month: 'Januari',
            date: '14',
            day: 'Rabu',
            hours: {
                start: '08.00',
                finish: 'Selesai'
            }
        },
        reception: {
            year: '2026',
            month: 'fabuari',
            date: '7',
            day: 'minggu',
            hours: {
                start: '11.00',
                finish: 'Selesai'
            }
        },
        address: 'Kranggan lembur 2 kelurahan jatirangga kecamatan Jatisampurna'
    },

    link: {
        calendar: 'https://calendar.app.google/oSVLRMYC79GzuA4f9',
        map: 'https://maps.app.goo.gl/hAZr1y29R8RXZFmVA?g_st=ac',
    },

    galeri: [
        {
            id: 1,
            image: './src/assets/images/ajam1.png'
        },
        {
            id: 2,
            image: './src/assets/images/ajam2.png'
        },
        {
            id: 3,
            image: './src/assets/images/ajam3.png'
        },
        {
            id: 4,
            image: './src/assets/images/ajam4.png'
        },
        {
            id: 5,
            image: './src/assets/images/ajam5.png'
        }
    ],

    bank: [
        {
            id: 1,
            name: 'Syauqi Hadzami',
            icon: './src/assets/images/bca.png',
            rekening: '12345678'
        },
        {
            id: 2,
            name: 'Risma Yanti',
            icon: './src/assets/images/bri.png',
            rekening: '12345678'
        },
    ],

    audio: './src/assets/audio/bermuara.mp3',

    api: 'https://script.google.com/macros/s/AKfycbyydz6N4p2VWUG8zsXeURv6ap9RP8a4eC3x6N3x6qTDjMVr1cIBz9S0NsHw2rWvBOSXGg/exec',

    navbar: [
        {
            id: 1,
            teks: 'Home',
            icon: 'bx bxs-home-heart',
            path: '#home',
        },
        {
            id: 2,
            teks: 'Mempelai',
            icon: 'bx bxs-group',
            path: '#bride',
        },
        {
            id: 3,
            teks: 'Tanggal',
            icon: 'bx bxs-calendar-check',
            path: '#time',
        },
        {
            id: 4,
            teks: 'Galeri',
            icon: 'bx bxs-photo-album',
            path: '#galeri',
        },
        {
            id: 5,
            teks: 'Ucapan',
            icon: 'bx bxs-message-rounded-dots',
            path: '#wishas',
        },
    ],
}
