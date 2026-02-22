import {
    GraduationCap, MapPin, DollarSign, BookOpen, Train, Award,
    Baby, Calculator, Music, School
} from "lucide-react";

export const eduToolsData = [
    {
        id: "education-utility",
        title: "Pendidikan & Sekolah",
        description: "Jarak sekolah, biaya kuliah, dan konversi nilai.",
        icon: GraduationCap,
        items: [
            { id: "primary-dist", title: "Primary School Distance", desc: "Cek radius 1km/2km dari alamat rumah untuk P1 registration.", icon: MapPin, href: "/tools/education/primary-dist" },
            { id: "tuition-rate", title: "Tuition Center Rate", desc: "Panduan harga les privat per jam (Math/Science).", icon: DollarSign, href: "/tools/education/tuition-rate" },
            { id: "uni-fee", title: "University Tuition Fee", desc: "Bandingkan biaya semester NUS/NTU/SMU/SUTD.", icon: School, href: "/tools/education/uni-fee" },
            { id: "skillsfuture", title: "SkillsFuture Credit", desc: "Cek sisa kredit dan kursus yang bisa diambil.", icon: BookOpen, href: "/tools/education/skillsfuture" },
            { id: "student-fare", title: "Student Concession Fare", desc: "Hitung ongkos bus/MRT pelajar (School Smartcard).", icon: Train, href: "/tools/education/student-fare" },
            { id: "gpa-calc", title: "IB/O-Level GPA Converter", desc: "Konversi nilai O-Level ke GPA Politeknik/JC.", icon: Calculator, href: "/tools/education/gpa-calc" },
            { id: "childcare-subsidy", title: "Childcare Subsidy Calc", desc: "Cek subsidi ECDA untuk infant care/preschool.", icon: Baby, href: "/tools/education/childcare-subsidy" },
            { id: "poly-cutoff", title: "Poly Course Cut-off", desc: "Tracking poin masuk jurusan politeknik (JAE).", icon: Award, href: "/tools/education/poly-cutoff" },
            { id: "library-seat", title: "Study Room Finder", desc: "Cek kursi kosong di perpustakaan/CC untuk belajar.", icon: MapPin, href: "/tools/education/library-seat" },
            { id: "music-lesson", title: "Music Lesson Rates", desc: "Bandingkan harga les piano/biola per grade.", icon: Music, href: "/tools/education/music-lesson" },
        ]
    }
];
