// ==========================================================================
// Programs Pages Interactive Controller (Overview + All 4 Program Tracks)
// ==========================================================================

const PROGRAM_GALLERIES = {
    overview: {
        collections: {
            intro: {
                label: 'Overview',
                count: 5,
                items: [
                    { 
                        src: '../assets/beyond-the-classroom.webp',
                        alt: 'Beyond the Classroom',
                        name: ['Beyond the Classroom', 'Programs Abroad Show', 'November 02–06, 2026'],
                    },
                    {
                        src: '../assets/as-it-happens.webp',
                        alt: 'As It Happens',
                        name: ['As It Happens...', 'Undergraduate Exhibition', 'October 17–November 01, 2026'],
                    },
                    {
                        src: '../assets/devo-alchemy-2.webp',
                        alt: 'Devotional Alchemy',
                        name: ['Devotional Alchemy', 'Connecticut Group Show', 'October 10–November 19, 2026'],
                    },
                    {
                        src: '../assets/roma-publications.webp',
                        alt: 'Roma Publications 1-524',
                        name: ['Roma Publications 1-524', 'Graphic Design Visiting Artist Show', 'September 29–October 15, 2026'],
                    },
                    {
                        src: '../assets/overcurrent.webp',
                        alt: 'Overcurrent',
                        name: ['Overcurrent', '2nd-Year MFA Show', 'September 19–October 04, 2026'],
                    },
                ]
            },
            exhibitions: {
                label: 'Exhibitions',
                count: 10,
                items: [
                    { 
                        src: '../assets/subsequent.webp',
                        alt: 'Subsequent',
                        name: ['Subsequent', 'Undergraduate Senior Projects \'25–\'26 Part II', 'November 23–December 08, 2026'],
                    },
                    { 
                        src: '../assets/undercurrent.gif',
                        alt: 'undercurrent',
                        name: ['undercurrent', '1st-Year MFA Show', 'November 14–December 06, 2026'],
                    },
                    { 
                        src: '../assets/beyond-the-classroom.webp',
                        alt: 'Beyond the Classroom',
                        name: ['Beyond the Classroom', 'Programs Abroad Show', 'November 02–06, 2026'],
                    },
                    {
                        src: '../assets/as-it-happens.webp',
                        alt: 'As It Happens',
                        name: ['As It Happens...', 'Undergraduate Exhibition', 'October 17–November 01, 2026'],
                    },
                    {
                        src: '../assets/devo-alchemy-2.webp',
                        alt: 'Devotional Alchemy',
                        name: ['Devotional Alchemy', 'Connecticut Group Show', 'October 10–November 19, 2026'],
                    },
                    {
                        src: '../assets/roma-publications.webp',
                        alt: 'Roma Publications 1-524',
                        name: ['Roma Publications 1-524', 'Graphic Design Visiting Artist Show', 'September 29–October 15, 2026'],
                    },
                    {
                        src: '../assets/overcurrent.webp',
                        alt: 'Overcurrent',
                        name: ['Overcurrent', '2nd-Year MFA Show', 'September 19–October 04, 2026'],
                    },
                    {
                        src: '../assets/think-tank-2026.webp',
                        alt: 'Think Tank 2026',
                        name: ['Think Tank 2026', 'Gateway Mural and Exhibition', 'September 08–24, 2026'],
                    },
                    {
                        src: '../assets/euphonia.webp',
                        alt: 'euphonia',
                        name: ['euphonia', 'ACES Educational Center for the Arts Multimedia Exhibition', 'June 04–August 20, 2026'],
                    },
                    {
                        src: '../assets/picture-show.webp',
                        alt: 'Picture Show',
                        name: ['Picture Show', 'Thesis Exhibition', 'May 12–20, 2026'],
                    },
                ]
            },
            lectures: {
                label: 'Artist Lectures',
                count: 5,
                items: [
                    { 
                        src: '../assets/dickinson.webp',
                        alt: 'Jessica Dickinson',
                        name: ['Jessica Dickinson', 'Visiting Artist Lecture in Painting & Printmaking', 'March 05, 2027'],
                    },
                    { 
                        src: '../assets/galindo.webp',
                        alt: 'Regina José Galindo',
                        name: ['Regina José Galindo', 'Visiting Artist Lecture in Sculpture', 'December 04, 2026'],
                    },
                    { 
                        src: '../assets/sharlet.webp',
                        alt: 'Jeff Sharlet',
                        name: ['Jeff Sharlet', 'Visiting Artist Lecture in Photography', 'November 18, 2026'],
                    },
                    {
                        src: '../assets/soto.webp',
                        alt: 'Edra Soto',
                        name: ['Edra Soto', 'Visiting Artist Lecture in Sculpture', 'November 13, 2026'],
                    },
                    {
                        src: '../assets/eisenman-zammiello.webp',
                        alt: 'Nicole Eisenman and Craig Zammiello',
                        name: ['Nicole Eisenman and Craig Zammiello', 'An artist-printmaker and master printer in conversation', 'November 12, 2026'],
                    },
                ]
            },
        }
    },
    gd: {
        collections: {
            intro: {
                label: 'Overview',
                count: 4,
                items: [
                    { 
                        src: '../assets/tender-hell-1.webp',
                        alt: 'Tender Hell',
                        name: 'Installation images of the 2026 MFA thesis show in Graphic Design, Tender Hell.',
                        italicPhrase: 'Tender Hell',
                    },
                    { 
                        src: '../assets/tender-hell-2.webp',
                        alt: 'Regina José Galindo',
                        name: 'Installation images of the 2026 MFA thesis show in Graphic Design, Tender Hell.',
                        italicPhrase: 'Tender Hell',
                    },
                    { 
                        src: '../assets/tender-hell-3.webp',
                        alt: 'Jeff Sharlet',
                        name: 'Installation images of the 2026 MFA thesis show in Graphic Design, Tender Hell.',
                        italicPhrase: 'Tender Hell',
                    },
                    {
                        src: '../assets/tender-hell-4.webp',
                        alt: 'Edra Soto',
                        name: 'Installation images of the 2026 MFA thesis show in Graphic Design, Tender Hell.',
                        italicPhrase: 'Tender Hell',
                    },
                ]
            },
            exhibitions: {
                label: 'Exhibitions',
                count: 8,
                items: [
                    { 
                        src: '../assets/tar-1.webp',
                        alt: 'Today a Reader',
                        name: ['Today a Reader', '2019 Graphic Design MFA Thesis Show', 'May 11–18, 2019'],
                    },
                    { 
                        src: '../assets/tar-2.webp',
                        alt: 'Today a Reader',
                        name: ['Today a Reader', '2019 Graphic Design MFA Thesis Show', 'May 11–18, 2019'],
                    },
                    { 
                        src: '../assets/tar-3.webp',
                        alt: 'Today a Reader',
                        name: ['Today a Reader', '2019 Graphic Design MFA Thesis Show', 'May 11–18, 2019'],
                    },
                    { 
                        src: '../assets/tar-4.webp',
                        alt: 'Today a Reader',
                        name: ['Today a Reader', '2019 Graphic Design MFA Thesis Show', 'May 11–18, 2019'],
                    },
                    { 
                        src: '../assets/tar-5.webp',
                        alt: 'Today a Reader',
                        name: ['Today a Reader', '2019 Graphic Design MFA Thesis Show', 'May 11–18, 2019'],
                    },
                    { 
                        src: '../assets/tar-6.webp',
                        alt: 'Today a Reader',
                        name: ['Today a Reader', '2019 Graphic Design MFA Thesis Show', 'May 11–18, 2019'],
                    },
                    { 
                        src: '../assets/tar-7.webp',
                        alt: 'Today a Reader',
                        name: ['Today a Reader', '2019 Graphic Design MFA Thesis Show', 'May 11–18, 2019'],
                    },
                    { 
                        src: '../assets/tar-8.webp',
                        alt: 'Today a Reader',
                        name: ['Today a Reader', '2019 Graphic Design MFA Thesis Show', 'May 11–18, 2019'],
                    },
                ]
            },
            facilities: {
                label: 'Facilities',
                count: 6,
                items: [
                    {
                        src: '../assets/gh-gallery.webp',
                        alt: 'Green Hall Gallery',
                        name: 'Green Hall Gallery',
                        address: '1156 Chapel Street',
                        hours: 'Monday–Sunday: 12:00 AM–4:00 AM ET'
                    },
                    {
                        src: '../assets/eg.webp',
                        alt: '32 Edgewood Gallery',
                        name: '32 Edgewood Gallery',
                        address: '32 Edgewood Avenue',
                        hours: 'Hours vary by exhibition. Please see the calendar for details.'
                    },
                    {
                        src: '../assets/3d-printing.webp',
                        alt: '3D Printing',
                        name: '3D Printing',
                        hours: '24 hours a day for MFA students who have completed the required training.'
                    },
                    {
                        src: '../assets/laser-lab.webp',
                        alt: 'Laser Lab',
                        name: 'Laser Lab',
                        address: 'Basement floor, Room 20',
                        floor: 'Basement',
                        hours: 'Consult the Laser Lab Sign-Up Sheet on the Digital Media Labs Hub.'
                    },
                    {
                        src: '../assets/eps.webp',
                        alt: 'Edgewood Production Studio',
                        name: 'Edgewood Production Studio',
                        address: '36 Edgewood Avenue',
                        floor: 'Basement Floor, Room 17',
                        hours: 'Monday–Sunday: 6:00 PM–12:00 PM ET'
                    },
                    {
                        src: '../assets/all-school-lab.webp',
                        alt: 'All School Computer Labs',
                        name: 'All School Computer Labs',
                        address: '1156 Chapel Street, Room 209 + 215B',
                        floor: '36 Edgewood Avenue, Room 412',
                        hours: '24 hours a day for students who have completed the required training.'
                    },
                ]
            }
        }
    },
    pp: {
        collections: {
            intro: {
                label: 'Overview',
                count: 4,
                items: [
                    { 
                        src: '../assets/somehow-desire-1.webp',
                        alt: 'Somehow Desire',
                        name: 'Installation images of the 2026 MFA thesis show in Painting & Printmaking, Somehow Desire (Part I).',
                        italicPhrase: 'Somehow Desire (Part I)',
                    },
                    { 
                        src: '../assets/somehow-desire-2.webp',
                        alt: 'Somehow Desire',
                        name: 'Installation images of the 2026 MFA thesis show in Painting & Printmaking, Somehow Desire (Part I).',
                        italicPhrase: 'Somehow Desire (Part I)',
                    },
                    { 
                        src: '../assets/somehow-desire-3.webp',
                        alt: 'Somehow Desire',
                        name: 'Installation images of the 2026 MFA thesis show in Painting & Printmaking, Somehow Desire (Part I).',
                        italicPhrase: 'Somehow Desire (Part I)',
                    },
                    { 
                        src: '../assets/somehow-desire-4.webp',
                        alt: 'Somehow Desire',
                        name: 'Installation images of the 2026 MFA thesis show in Painting & Printmaking, Somehow Desire (Part I).',
                        italicPhrase: 'Somehow Desire (Part I)',
                    },
                ]
            },
            exhibitions: {
                label: 'Exhibitions',
                count: 17,
                items: [
                    { 
                        src: '../assets/again-always-1.webp',
                        alt: 'Again, Always, Part I',
                        name: ['Again, Always, Part I', 'Painting & Printmaking MFA Thesis Show', 'February 1–8, 2019'],
                    },
                    { 
                        src: '../assets/again-always-2.webp',
                        alt: 'Again, Always, Part I',
                        name: ['Again, Always, Part I', 'Painting & Printmaking MFA Thesis Show', 'February 1–8, 2019'],
                    },
                    { 
                        src: '../assets/again-always-3.webp',
                        alt: 'Again, Always, Part I',
                        name: ['Again, Always, Part I', 'Painting & Printmaking MFA Thesis Show', 'February 1–8, 2019'],
                    },
                    { 
                        src: '../assets/again-always-4.webp',
                        alt: 'Again, Always, Part I',
                        name: ['Again, Always, Part I', 'Painting & Printmaking MFA Thesis Show', 'February 1–8, 2019'],
                    },
                    { 
                        src: '../assets/again-always-5.webp',
                        alt: 'Again, Always, Part I',
                        name: ['Again, Always, Part I', 'Painting & Printmaking MFA Thesis Show', 'February 1–8, 2019'],
                    },
                    { 
                        src: '../assets/again-always-6.webp',
                        alt: 'Again, Always, Part I',
                        name: ['Again, Always, Part I', 'Painting & Printmaking MFA Thesis Show', 'February 1–8, 2019'],
                    },
                    { 
                        src: '../assets/again-always-7.webp',
                        alt: 'Again, Always, Part I',
                        name: ['Again, Always, Part I', 'Painting & Printmaking MFA Thesis Show', 'February 1–8, 2019'],
                    },
                    { 
                        src: '../assets/again-always-8.webp',
                        alt: 'Again, Always, Part I',
                        name: ['Again, Always, Part I', 'Painting & Printmaking MFA Thesis Show', 'February 1–8, 2019'],
                    },
                    { 
                        src: '../assets/again-always-9.webp',
                        alt: 'Again, Always, Part I',
                        name: ['Again, Always, Part I', 'Painting & Printmaking MFA Thesis Show', 'February 1–8, 2019'],
                    },
                    { 
                        src: '../assets/again-always-10.webp',
                        alt: 'Again, Always, Part I',
                        name: ['Again, Always, Part I', 'Painting & Printmaking MFA Thesis Show', 'February 1–8, 2019'],
                    },
                    { 
                        src: '../assets/again-always-11.webp',
                        alt: 'Again, Always, Part I',
                        name: ['Again, Always, Part I', 'Painting & Printmaking MFA Thesis Show', 'February 1–8, 2019'],
                    },
                    { 
                        src: '../assets/again-always-12.webp',
                        alt: 'Again, Always, Part I',
                        name: ['Again, Always, Part I', 'Painting & Printmaking MFA Thesis Show', 'February 1–8, 2019'],
                    },
                    { 
                        src: '../assets/again-always-13.webp',
                        alt: 'Again, Always, Part I',
                        name: ['Again, Always, Part I', 'Painting & Printmaking MFA Thesis Show', 'February 1–8, 2019'],
                    },
                    { 
                        src: '../assets/again-always-14.webp',
                        alt: 'Again, Always, Part I',
                        name: ['Again, Always, Part I', 'Painting & Printmaking MFA Thesis Show', 'February 1–8, 2019'],
                    },
                    { 
                        src: '../assets/again-always-15.webp',
                        alt: 'Again, Always, Part I',
                        name: ['Again, Always, Part I', 'Painting & Printmaking MFA Thesis Show', 'February 1–8, 2019'],
                    },
                    { 
                        src: '../assets/again-always-16.webp',
                        alt: 'Again, Always, Part I',
                        name: ['Again, Always, Part I', 'Painting & Printmaking MFA Thesis Show', 'February 1–8, 2019'],
                    },
                    { 
                        src: '../assets/again-always-17.webp',
                        alt: 'Again, Always, Part I',
                        name: ['Again, Always, Part I', 'Painting & Printmaking MFA Thesis Show', 'February 1–8, 2019'],
                    },
                ]
            },
            facilities: {
                label: 'Facilities',
                count: 9,
                items: [
                    {
                        src: '../assets/gh-gallery.webp',
                        alt: 'Green Hall Gallery',
                        name: 'Green Hall Gallery',
                        address: '1156 Chapel Street',
                        hours: 'Monday–Sunday: 12:00 AM–4:00 AM ET'
                    },
                    {
                        src: '../assets/eg.webp',
                        alt: '32 Edgewood Gallery',
                        name: '32 Edgewood Gallery',
                        address: '32 Edgewood Avenue',
                        hours: 'Hours vary by exhibition. Please see the calendar for details.'
                    },
                    {
                        src: '../assets/3d-printing.webp',
                        alt: '3D Printing',
                        name: '3D Printing',
                        hours: '24 hours a day for MFA students who have completed the required training.'
                    },
                    {
                        src: '../assets/printshop.webp',
                        alt: 'Printshop',
                        name: 'Printshop',
                        address: '353 Crown Street',
                        floor: 'Basement Floor, Room C14',
                        hours: ['Monday: 6:00 AM–12:00 PM ET', 'Tuesday–Thursday: 12:00 AM–12:00 PM ET', 'Friday: 12:00 AM–6:00 AM ET', 'Saturday: Closed', 'Sunday: 12:00 AM–10:00 AM ET'],
                    },
                    {
                        src: '../assets/laser-lab.webp',
                        alt: 'Laser Lab',
                        name: 'Laser Lab',
                        address: 'Basement floor, Room 20',
                        floor: 'Basement',
                        hours: 'Consult the Laser Lab Sign-Up Sheet on the Digital Media Labs Hub.'
                    },
                    {
                        src: '../assets/eps.webp',
                        alt: 'Edgewood Production Studio',
                        name: 'Edgewood Production Studio',
                        address: '36 Edgewood Avenue',
                        floor: 'Basement Floor, Room 17',
                        hours: 'Monday–Sunday: 6:00 PM–12:00 PM ET'
                    },
                    {
                        src: '../assets/crown-spray-booth.webp',
                        alt: 'Crown Spray Booth',
                        name: 'Crown Spray Booth',
                        address: '353 Crown Street',
                        floor: 'Second Floor, Room C207',
                        hours: 'Monday–Friday: Closed'
                    },
                    {
                        src: '../assets/rmlc.webp',
                        alt: 'Ralph Mayer Learning Center',
                        name: 'Ralph Mayer Learning Center',
                        hours: 'By appointment only.'
                    },
                    {
                        src: '../assets/all-school-lab.webp',
                        alt: 'All School Computer Labs',
                        name: 'All School Computer Labs',
                        address: '1156 Chapel Street, Room 209 + 215B',
                        floor: '36 Edgewood Avenue, Room 412',
                        hours: '24 hours a day for students who have completed the required training.'
                    },
                ]
            }
        }
    },
    photography: {
        collections: {
            intro: {
                label: 'Overview',
                count: 4,
                items: [
                    { 
                        src: '../assets/picture-show-1.webp',
                        alt: 'Somehow Desire',
                        name: 'Installation images of the 2026 MFA thesis show in Photography, Picture Show.',
                        italicPhrase: 'Picture Show',
                    },
                    { 
                        src: '../assets/picture-show-2.webp',
                        alt: 'Picture Show',
                        name: 'Installation images of the 2026 MFA thesis show in Photography, Picture Show.',
                        italicPhrase: 'Picture Show',
                    },
                    { 
                        src: '../assets/picture-show-3.webp',
                        alt: 'Picture Show',
                        name: 'Installation images of the 2026 MFA thesis show in Photography, Picture Show.',
                        italicPhrase: 'Picture Show',
                    },
                    { 
                        src: '../assets/picture-show-4.webp',
                        alt: 'Picture Show',
                        name: 'Installation images of the 2026 MFA thesis show in Photography, Picture Show.',
                        italicPhrase: 'Picture Show',
                    },
                ]
            },            
            exhibitions: {
                label: 'Exhibitions',
                count: 11,
                items: [
                    { 
                        src: '../assets/photography-ts-1.webp',
                        alt: 'Yale MFA Photography Thesis Show',
                        name: ['Yale MFA Photography Thesis Show', 'Spring 2019', 'April 25–May 04, 2019'],
                    },
                    { 
                        src: '../assets/photography-ts-2.webp',
                        alt: 'Yale MFA Photography Thesis Show',
                        name: ['Yale MFA Photography Thesis Show', 'Spring 2019', 'April 25–May 04, 2019'],
                    },
                    { 
                        src: '../assets/photography-ts-3.webp',
                        alt: 'Yale MFA Photography Thesis Show',
                        name: ['Yale MFA Photography Thesis Show', 'Spring 2019', 'April 25–May 04, 2019'],
                    },
                    { 
                        src: '../assets/photography-ts-4.webp',
                        alt: 'Yale MFA Photography Thesis Show',
                        name: ['Yale MFA Photography Thesis Show', 'Spring 2019', 'April 25–May 04, 2019'],
                    },
                    { 
                        src: '../assets/photography-ts-5.webp',
                        alt: 'Yale MFA Photography Thesis Show',
                        name: ['Yale MFA Photography Thesis Show', 'Spring 2019', 'April 25–May 04, 2019'],
                    },
                    { 
                        src: '../assets/photography-ts-6.webp',
                        alt: 'Yale MFA Photography Thesis Show',
                        name: ['Yale MFA Photography Thesis Show', 'Spring 2019', 'April 25–May 04, 2019'],
                    },
                    { 
                        src: '../assets/photography-ts-7.webp',
                        alt: 'Yale MFA Photography Thesis Show',
                        name: ['Yale MFA Photography Thesis Show', 'Spring 2019', 'April 25–May 04, 2019'],
                    },
                    { 
                        src: '../assets/photography-ts-8.webp',
                        alt: 'Yale MFA Photography Thesis Show',
                        name: ['Yale MFA Photography Thesis Show', 'Spring 2019', 'April 25–May 04, 2019'],
                    },
                    { 
                        src: '../assets/photography-ts-9.webp',
                        alt: 'Yale MFA Photography Thesis Show',
                        name: ['Yale MFA Photography Thesis Show', 'Spring 2019', 'April 25–May 04, 2019'],
                    },
                    { 
                        src: '../assets/photography-ts-10.webp',
                        alt: 'Yale MFA Photography Thesis Show',
                        name: ['Yale MFA Photography Thesis Show', 'Spring 2019', 'April 25–May 04, 2019'],
                    },
                    { 
                        src: '../assets/photography-ts-11.webp',
                        alt: 'Yale MFA Photography Thesis Show',
                        name: ['Yale MFA Photography Thesis Show', 'Spring 2019', 'April 25–May 04, 2019'],
                    },
                ]
            },  
            facilities: {
                label: 'Facilities',
                count: 8,
                items: [
                    {
                        src: '../assets/gh-gallery.webp',
                        alt: 'Green Hall Gallery',
                        name: 'Green Hall Gallery',
                        address: '1156 Chapel Street',
                        hours: 'Monday–Sunday: 12:00 AM–4:00 AM ET'
                    },
                    {
                        src: '../assets/eg.webp',
                        alt: '32 Edgewood Gallery',
                        name: '32 Edgewood Gallery',
                        address: '32 Edgewood Avenue',
                        hours: 'Hours vary by exhibition. Please see the calendar for details.'
                    },
                    {
                        src: '../assets/3d-printing.webp',
                        alt: '3D Printing',
                        name: '3D Printing',
                        hours: '24 hours a day for MFA students who have completed the required training.'
                    },
                    {
                        src: '../assets/laser-lab.webp',
                        alt: 'Laser Lab',
                        name: 'Laser Lab',
                        address: 'Basement floor, Room 20',
                        floor: 'Basement',
                        hours: 'Consult the Laser Lab Sign-Up Sheet on the Digital Media Labs Hub.'
                    },
                    {
                        src: '../assets/eps.webp',
                        alt: 'Edgewood Production Studio',
                        name: 'Edgewood Production Studio',
                        address: '36 Edgewood Avenue',
                        floor: 'Basement Floor, Room 17',
                        hours: 'Monday–Sunday: 6:00 PM–12:00 PM ET'
                    },
                    {
                        src: '../assets/all-school-lab.webp',
                        alt: 'All School Computer Labs',
                        name: 'All School Computer Labs',
                        address: '1156 Chapel Street, Room 209 + 215B',
                        floor: '36 Edgewood Avenue, Room 412',
                        hours: '24 hours a day for students who have completed the required training.'
                    },
                    {
                        src: '../assets/photography-lab.webp',
                        alt: 'Photography Lab',
                        name: 'Photography Lab',
                        address: ['Green Hall', '1156 Chapel Street, Ground Floor', 'Photography Lab (G19)', 'Darkrooms (G11, G12)'],
                        hours: ['Monday–Thursday: 10:00 PM–11:00 AM ET', 'Friday–Saturday: Closed', 'Sunday: 12:00 PM–11:00 AM ET'],
                    },
                    {
                        src: '../assets/equipment.webp',
                        alt: 'Darkroom Equipment Checkout',
                        name: 'Darkroom Equipment Checkout',
                        address: '1156 Chapel Street, Basement',
                        hours: 'Hours subject to change.'
                    },
                ]
            }
        }
    },
    sculpture: {
        collections: {
            intro: {
                label: 'Overview',
                count: 4,
                items: [
                    { 
                        src: '../assets/good-form-i-1.webp',
                        alt: 'GOOD FORM I',
                        name: 'Installation images of the 2026 MFA thesis show in Sculpture, GOOD FORM I.',
                        italicPhrase: 'GOOD FORM I',
                    },
                    { 
                        src: '../assets/good-form-i-2.webp',
                        alt: 'GOOD FORM I',
                        name: 'Installation images of the 2026 MFA thesis show in Sculpture, GOOD FORM I.',
                        italicPhrase: 'GOOD FORM I',
                    },
                    { 
                        src: '../assets/good-form-i-3.webp',
                        alt: 'GOOD FORM I',
                        name: 'Installation images of the 2026 MFA thesis show in Sculpture, GOOD FORM I.',
                        italicPhrase: 'GOOD FORM I',
                    },
                    { 
                        src: '../assets/good-form-i-4.webp',
                        alt: 'GOOD FORM I',
                        name: 'Installation images of the 2026 MFA thesis show in Sculpture, GOOD FORM I.',
                        italicPhrase: 'GOOD FORM I',
                    },
                ]
            },            
            exhibitions: {
                label: 'Exhibitions',
                count: 10,
                items: [
                    { 
                        src: '../assets/rad-1.webp',
                        alt: 'Ripe at Dawn, Part I',
                        name: ['Ripe at Dawn, Part I', 'Sculpture MFA Thesis Show', 'March 08–15, 2019'],
                    },
                    { 
                        src: '../assets/rad-2.webp',
                        alt: 'Ripe at Dawn, Part I',
                        name: ['Ripe at Dawn, Part I', 'Sculpture MFA Thesis Show', 'March 08–15, 2019'],
                    },
                    { 
                        src: '../assets/rad-3.webp',
                        alt: 'Ripe at Dawn, Part I',
                        name: ['Ripe at Dawn, Part I', 'Sculpture MFA Thesis Show', 'March 08–15, 2019'],
                    },
                    { 
                        src: '../assets/rad-4.webp',
                        alt: 'Ripe at Dawn, Part I',
                        name: ['Ripe at Dawn, Part I', 'Sculpture MFA Thesis Show', 'March 08–15, 2019'],
                    },
                    { 
                        src: '../assets/rad-5.webp',
                        alt: 'Ripe at Dawn, Part I',
                        name: ['Ripe at Dawn, Part I', 'Sculpture MFA Thesis Show', 'March 08–15, 2019'],
                    },
                    { 
                        src: '../assets/rad-6.webp',
                        alt: 'Ripe at Dawn, Part I',
                        name: ['Ripe at Dawn, Part I', 'Sculpture MFA Thesis Show', 'March 08–15, 2019'],
                    },
                    { 
                        src: '../assets/rad-7.webp',
                        alt: 'Ripe at Dawn, Part I',
                        name: ['Ripe at Dawn, Part I', 'Sculpture MFA Thesis Show', 'March 08–15, 2019'],
                    },
                    { 
                        src: '../assets/rad-8.webp',
                        alt: 'Ripe at Dawn, Part I',
                        name: ['Ripe at Dawn, Part I', 'Sculpture MFA Thesis Show', 'March 08–15, 2019'],
                    },
                    { 
                        src: '../assets/rad-9.webp',
                        alt: 'Ripe at Dawn, Part I',
                        name: ['Ripe at Dawn, Part I', 'Sculpture MFA Thesis Show', 'March 08–15, 2019'],
                    },
                    { 
                        src: '../assets/rad-10.webp',
                        alt: 'Ripe at Dawn, Part I',
                        name: ['Ripe at Dawn, Part I', 'Sculpture MFA Thesis Show', 'March 08–15, 2019'],
                    },
                ]
            },  
            facilities: {
                label: 'Facilities',
                count: 6,
                items: [
                    {
                        src: '../assets/eg.webp',
                        alt: '32 Edgewood Gallery',
                        name: '32 Edgewood Gallery',
                        address: '32 Edgewood Avenue',
                        hours: 'Hours vary by exhibition. Please see the calendar for details.'
                    },
                    {
                        src: '../assets/fabrication-shop.webp',
                        alt: 'Fabrication Shop',
                        name: 'Fabrication Shop',
                        address: '36 Edgewood Avenue, Room 110',
                        hours: ['Monday–Thursday: 10:00 PM–9:00 AM ET', 'Friday: 11:00 PM–9:00 AM ET', 'Saturday–Sunday: 1:00–9:00 AM ET'],
                    },
                    {
                        src: '../assets/3d-printing.webp',
                        alt: '3D Printing',
                        name: '3D Printing',
                        hours: '24 hours a day for MFA students who have completed the required training.'
                    },
                    {
                        src: '../assets/laser-lab.webp',
                        alt: 'Laser Lab',
                        name: 'Laser Lab',
                        address: 'Basement floor, Room 20',
                        floor: 'Basement',
                        hours: 'Consult the Laser Lab Sign-Up Sheet on the Digital Media Labs Hub.'
                    },
                    {
                        src: '../assets/eps.webp',
                        alt: 'Edgewood Production Studio',
                        name: 'Edgewood Production Studio',
                        address: '36 Edgewood Avenue',
                        floor: 'Basement Floor, Room 17',
                        hours: 'Monday–Sunday: 6:00 PM–12:00 PM ET'
                    },
                    {
                        src: '../assets/all-school-lab.webp',
                        alt: 'All School Computer Labs',
                        name: 'All School Computer Labs',
                        address: '1156 Chapel Street, Room 209 + 215B',
                        floor: '36 Edgewood Avenue, Room 412',
                        hours: '24 hours a day for students who have completed the required training.'
                    },
                ]
            }
        }
    },

    // ==========================================================================
    // Undergraduate & Summer Programs Interactive Controller
    // ==========================================================================
    usp: {
        collections: {
            intro: {
                label: 'Overview',
                count: 4,
                items: [
                    {
                        src: '../assets/this-and-1.webp',
                        alt: 'This And',
                        name: ['Installation images of the 2026 Undergraduate thesis show, This And.'],
                        italicPhrase: 'This And',
                    },
                    {
                        src: '../assets/this-and-2.webp',
                        alt: 'This And',
                        name: ['Installation images of the 2026 Undergraduate thesis show, This And.'],
                        italicPhrase: 'This And',
                    },
                    {
                        src: '../assets/this-and-3.webp',
                        alt: 'This And',
                        name: ['Installation images of the 2026 Undergraduate thesis show, This And.'],
                        italicPhrase: 'This And',
                    },
                    {
                        src: '../assets/this-and-4.webp',
                        alt: 'This And',
                        name: ['Installation images of the 2026 Undergraduate thesis show, This And.'],
                        italicPhrase: 'This And',
                    },
                ]
            },
            exhibitions: {
                label: 'Exhibitions',
                count: 6,
                items: [
                    {
                        src: '../assets/unfinished-1.webp',
                        alt: 'UNFINISHED',
                        name: ['UNFINISHED', 'An undergraduate exhibition of Senior Thesis Works-in-Progress', 'November 23, 2019–January 10, 2020'],
                    },
                    {
                        src: '../assets/unfinished-2.webp',
                        alt: 'UNFINISHED',
                        name: ['UNFINISHED', 'An undergraduate exhibition of Senior Thesis Works-in-Progress', 'November 23, 2019–January 10, 2020'],
                    },
                    {
                        src: '../assets/unfinished-3.webp',
                        alt: 'UNFINISHED',
                        name: ['UNFINISHED', 'An undergraduate exhibition of Senior Thesis Works-in-Progress', 'November 23, 2019–January 10, 2020'],
                    },
                    {
                        src: '../assets/unfinished-4.webp',
                        alt: 'UNFINISHED',
                        name: ['UNFINISHED', 'An undergraduate exhibition of Senior Thesis Works-in-Progress', 'November 23, 2019–January 10, 2020'],
                    },
                    {
                        src: '../assets/unfinished-5.webp',
                        alt: 'UNFINISHED',
                        name: ['UNFINISHED', 'An undergraduate exhibition of Senior Thesis Works-in-Progress', 'November 23, 2019–January 10, 2020'],
                    },
                    {
                        src: '../assets/unfinished-6.webp',
                        alt: 'UNFINISHED',
                        name: ['UNFINISHED', 'An undergraduate exhibition of Senior Thesis Works-in-Progress', 'November 23, 2019–January 10, 2020'],
                    },
                ]
            },
            facilities: {
                label: 'Facilities',
                count: 5,
                items: [
                    {
                        src: '../assets/gh-gallery.webp',
                        alt: 'Green Hall Gallery',
                        name: 'Green Hall Gallery',
                        address: '1156 Chapel Street',
                        hours: 'Monday–Sunday: 12:00 AM–4:00 AM ET'
                    },
                    {
                        src: '../assets/eg.webp',
                        alt: '32 Edgewood Gallery',
                        name: '32 Edgewood Gallery',
                        address: '32 Edgewood Avenue',
                        hours: 'Hours vary by exhibition. Please see the calendar for details.'
                    },
                    {
                        src: '../assets/3d-printing.webp',
                        alt: '3D Printing',
                        name: '3D Printing',
                        hours: '24 hours a day for MFA students who have completed the required training.'
                    },
                    {
                        src: '../assets/eps.webp',
                        alt: 'Edgewood Production Studio',
                        name: 'Edgewood Production Studio',
                        address: '36 Edgewood Avenue',
                        floor: 'Basement Floor, Room 17',
                        hours: 'Monday–Sunday: 6:00 PM–12:00 PM ET'
                    },
                    {
                        src: '../assets/all-school-lab.webp',
                        alt: 'All School Computer Labs',
                        name: 'All School Computer Labs',
                        address: '1156 Chapel Street, Room 209 + 215B',
                        floor: '36 Edgewood Avenue, Room 412',
                        hours: '24 hours a day for students who have completed the required training.'
                    },
                ]
            }
        }
    }
};

function renderFormattedCaption(containerEl, item, isFacility) {
    if (!containerEl || !item) return;

    if (isFacility && (item.name || item.location || item.floor || item.address || item.hours)) {
        const toLines = (value) => (Array.isArray(value) ? value : [value]).map((line) => String(line ?? '').trim()).filter(Boolean);
        const placeLines = toLines(item.floor ?? item.location);
        const addressLines = toLines(item.address);
        const hoursList = toLines(item.hours);

        containerEl.classList.add('is-facility-caption');
        containerEl.innerHTML = [
            item.name ? `<span class="facility-cap-name">${escapeHtml(item.name)}</span>` : '',
            ...placeLines.map((line) => `<span class="facility-cap-line">${escapeHtml(line)}</span>`),
            ...addressLines.map((line) => `<span class="facility-cap-line">${escapeHtml(line)}</span>`),
            hoursList.length
                ? `<span class="facility-cap-hours">${hoursList.map((line) => `<span class="facility-cap-hours-line">${escapeHtml(line)}</span>`).join('')}</span>`
                : ''
        ].join('');
        return;
    }

    const raw = item.caption ?? item.name;
    const lines = (Array.isArray(raw) ? raw : String(raw ?? '').split('\n'))
        .map((line) => String(line).trim())
        .filter(Boolean);
    const formatLine = (line) => {
        const phrase = item.italicPhrase;
        const phraseIndex = phrase ? line.indexOf(phrase) : -1;
        if (phraseIndex === -1) return escapeHtml(line);

        return `${escapeHtml(line.slice(0, phraseIndex))}<em>${escapeHtml(phrase)}</em>${escapeHtml(line.slice(phraseIndex + phrase.length))}`;
    };

    if (lines.length > 1) {
        containerEl.classList.add('is-facility-caption');
        containerEl.innerHTML = lines.map((line, i) => {
            const cls = i === 0 ? 'facility-cap-name' : (i === lines.length - 1 ? 'facility-cap-hours' : 'facility-cap-line');
            return `<span class="${cls}">${formatLine(line)}</span>`;
        }).join('');
    } else {
        containerEl.classList.remove('is-facility-caption');
        containerEl.innerHTML = lines.length ? formatLine(lines[0]) : '';
    }
}

function getCollectionItems(col, key) {
    if (!col) return [];
    if (Array.isArray(col.items) && col.items.length) return col.items;

    return Array.from({ length: col.count }, (_, idx) => {
        if (key === 'facilities' && typeof col.facilityTemplate === 'function') {
            const meta = col.facilityTemplate(idx + 1, col.count);
            return {
                src: col.placeholderPrefix,
                alt: meta.name || `${col.label} ${idx + 1} of ${col.count}`,
                ...meta
            };
        }
        return {
            src: col.placeholderPrefix,
            alt: `${col.label} placeholder image ${idx + 1} of ${col.count}`,
            caption: col.captionTemplate(idx + 1, col.count)
        };
    });
}

function initProgramShowcases() {
    const sections = Array.from(document.querySelectorAll('.program-gallery-section'));
    if (!sections.length) return;

    const lightbox = document.getElementById('program-lightbox');
    const lightboxMedia = lightbox?.querySelector('.program-lightbox-media');
    const lightboxCaption = document.getElementById('program-lightbox-caption');
    const lightboxCounter = document.getElementById('program-lightbox-counter');
    const lightboxClose = document.getElementById('program-lightbox-close');
    const lightboxPrev = document.getElementById('program-lightbox-prev');
    const lightboxNext = document.getElementById('program-lightbox-next');

    let activeGallery = null;
    let lastFocusedEl = null;
    let touchStartX = 0;

    function openLightbox(gallery) {
        if (!lightbox) return;
        activeGallery = gallery;
        lastFocusedEl = document.activeElement;
        gallery.fillLightbox();
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        lightboxClose?.focus();
    }

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        activeGallery = null;
        lastFocusedEl?.focus();
    }

    const stepActive = (delta) => activeGallery?.step(delta);

    lightboxClose?.addEventListener('click', closeLightbox);
    lightbox?.querySelector('[data-lightbox-close]')?.addEventListener('click', closeLightbox);
    lightboxPrev?.addEventListener('click', () => stepActive(-1));
    lightboxNext?.addEventListener('click', () => stepActive(1));

    lightbox?.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox?.addEventListener('touchend', (e) => {
        const deltaX = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(deltaX) > 40) stepActive(deltaX < 0 ? 1 : -1);
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
        if (!lightbox?.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') stepActive(-1);
        if (e.key === 'ArrowRight') stepActive(1);
    });

    sections.forEach((showcase) => {
        const programKey = showcase.dataset.program || 'overview';
        const programConfig = PROGRAM_GALLERIES[programKey] || PROGRAM_GALLERIES.overview;

        const allKeys = Object.keys(programConfig.collections);
        const wanted = (showcase.dataset.collections || '')
            .split(',')
            .map((key) => key.trim())
            .filter((key) => allKeys.includes(key));
        const collectionKeys = wanted.length ? wanted : allKeys;

        const tabsContainer = showcase.querySelector('.gallery-tabs');
        const slidesContainer = showcase.querySelector('.gallery-slides');
        const metaEl = showcase.querySelector('.gallery-meta');
        const metaLabelEl = showcase.querySelector('.meta-label');
        const metaCounterEl = showcase.querySelector('.meta-counter');
        const captionEl = showcase.querySelector('.gallery-caption');
        const prevBtn = showcase.querySelector('[data-gallery-prev]');
        const nextBtn = showcase.querySelector('[data-gallery-next]');

        const showTabs = collectionKeys.length > 1 || showcase.dataset.showTabs === 'true';
        if (tabsContainer && !showTabs) tabsContainer.style.display = 'none';

        let activeKey = collectionKeys[0];
        let currentItems = [];
        let currentIndex = 0;

        const buildImgs = (className) => currentItems.map((item, idx) => `
            <img
                class="${className}${idx === 0 ? ' active' : ''}"
                src="${item.src}"
                alt="${escapeHtml(item.alt)}"
            />
        `).join('');

        function renderTabs() {
            if (!tabsContainer || !showTabs) return;
            tabsContainer.innerHTML = collectionKeys.map((key) => {
                const col = programConfig.collections[key];
                const isActive = key === activeKey;
                const totalCount = Array.isArray(col.items) && col.items.length ? col.items.length : col.count;
                return `
                    <button
                        type="button"
                        class="gallery-tab${isActive ? ' active' : ''}"
                        data-collection="${key}"
                        aria-pressed="${String(isActive)}">
                        <span>${col.label}</span>
                        <span class="gallery-tab-count">${totalCount}</span>
                    </button>
                `;
            }).join('');
        }

        function mountCollectionImages(key) {
            activeKey = key;
            currentItems = getCollectionItems(programConfig.collections[activeKey], activeKey);
            if (slidesContainer) slidesContainer.innerHTML = buildImgs('gallery-slide');
        }

        function syncLightbox() {
            const col = programConfig.collections[activeKey];
            const current = currentItems[currentIndex];
            const counterText = `${currentIndex + 1} of ${currentItems.length}`;

            lightboxMedia?.querySelectorAll('img').forEach((img, idx) => {
                img.classList.toggle('active', idx === currentIndex);
            });
            if (lightboxCounter) lightboxCounter.textContent = `${col.label} · ${counterText}`;
            renderFormattedCaption(lightboxCaption, current, activeKey === 'facilities');
        }

        function fillLightbox() {
            if (lightboxMedia) lightboxMedia.innerHTML = buildImgs('');
            syncLightbox();
        }

        function setSlide(index) {
            if (!currentItems.length) return;
            currentIndex = (index + currentItems.length) % currentItems.length;

            const col = programConfig.collections[activeKey];
            const current = currentItems[currentIndex];
            const counterText = `${currentIndex + 1} of ${currentItems.length}`;

            slidesContainer?.querySelectorAll('.gallery-slide').forEach((img, idx) => {
                img.classList.toggle('active', idx === currentIndex);
            });

            if (metaLabelEl) metaLabelEl.textContent = col.label;
            if (metaCounterEl) metaCounterEl.textContent = counterText;
            metaEl?.setAttribute('aria-label', `${col.label} ${counterText}`);
            renderFormattedCaption(captionEl, current, activeKey === 'facilities');

            if (activeGallery === gallery) syncLightbox();
        }

        const gallery = {
            step: (delta) => setSlide(currentIndex + delta),
            fillLightbox
        };

        tabsContainer?.addEventListener('click', (e) => {
            const tab = e.target.closest('.gallery-tab');
            const nextKey = tab?.dataset.collection;
            if (!nextKey || nextKey === activeKey) return;

            mountCollectionImages(nextKey);
            renderTabs();
            setSlide(0);
            if (activeGallery === gallery) fillLightbox();
        });

        prevBtn?.addEventListener('click', (e) => {
            e.stopPropagation();
            setSlide(currentIndex - 1);
        });

        nextBtn?.addEventListener('click', (e) => {
            e.stopPropagation();
            setSlide(currentIndex + 1);
        });

        const open = () => openLightbox(gallery);
        slidesContainer?.addEventListener('click', open);
        slidesContainer?.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                open();
            }
        });

        mountCollectionImages(activeKey);
        renderTabs();
        setSlide(0);
    });
}

function initProgramAccordions() {
    document.querySelectorAll('.program-accordion-trigger').forEach((trigger) => {
        trigger.addEventListener('click', () => {
            const item = trigger.closest('.program-accordion-item');
            const actionLabel = trigger.querySelector('.program-accordion-action');
            if (!item) return;

            const willOpen = !item.classList.contains('open');
            item.classList.toggle('open', willOpen);
            trigger.setAttribute('aria-expanded', String(willOpen));

            if (actionLabel) {
                actionLabel.textContent = willOpen ? 'Hide' : 'View';
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initProgramShowcases();
    initProgramAccordions();
});