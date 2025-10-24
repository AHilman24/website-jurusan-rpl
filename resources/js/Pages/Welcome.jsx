// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
import ypcLogo from "@/assets/logo.ypc.png";
import rplLogo from "@/assets/logo.rpl.png";
import siswa from "@/assets/murid.png";
import prestasi from "@/assets/prestasi.jpg";
import galeri1 from "@/assets/gal1.png";
import galeri2 from "@/assets/gal2.png";
import galeri3 from "@/assets/gal3.png";
import galeri4 from "@/assets/gal4.png";
import galeri5 from "@/assets/gal5.png";
import galeri6 from "@/assets/gal6.png";
import galeri7 from "@/assets/gal7.jpeg";
import chlorine from "@/assets/chlorine.png";
import telkom from "@/assets/telkom.png";
import pplgLogo from "@/assets/pplg.png";
import { motion, useScroll } from "framer-motion";
// import features from './assets/features.png'

// import viteLogo from '/vite.svg'??
// import './App.css';
import { useEffect, useState } from "react";
// import { useEffect, useState } from 'react'

function App() {
    const { scrollYProgress } = useScroll();
    // const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const mouseMove = (e) => {
            setMousePosition({
                x: e.clientX,
                y: e.clientY,
            });
        };

        window.addEventListener("mousemove", mouseMove);
        return () => window.removeEventListener("mousemove", mouseMove);
    }, []);

    const [hero, setHero] = useState(null);

    //   const fetchHero = async () => {
    //     try {
    //       const response = await fetch("http://127.0.0.1:8000/api/hero");
    //       if (!response.ok) {
    //         throw new Error(`HTTP error! status: ${response.status}`);
    //       }
    //       const data = await response.json();
    //       setHero(data.data.description);
    //     } catch (error) {
    //       console.error("Error fetching hero:", error);
    //     }
    //   };

    //   useEffect(() => {
    //     fetchHero();
    //   }, []);

    return (
        <>
            <div className="relative min-h-screen w-full overflow-hidden">
                {/* Lingkaran gradient dengan efek blur */}
                <div className="absolute -top-40 -left-20 w-[550px] h-[550px] rounded-full bg-gradient-to-br from-blue-900 via-blue-500 to-white-100 opacity-60 blur-3xl z-0"></div>
                <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-blue-700 via-blue-500 to-white-100 opacity-60 blur-3xl z-0"></div>

                {/* Progress bar */}
                <motion.div
                    className="fixed z-[9999] top-0 left-0 right-0 h-1 bg-blue-500 origin-left"
                    style={{ scaleX: scrollYProgress }}
                />

                {/* cursor effects
        <motion.div
          className="fixed z-100 w-6 h-6 rounded-full bg-blue-500/50 pointer-events-none"
          animate={{ x: mousePosition.x - 12, y: mousePosition.y - 12 }}
          transition={{ type: 'spring', damping: 20 }}
        /> */}

                {/* Navbar */}
                <motion.nav
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 10 }}
                    transition={{ duration: 1 }}
                    className="absolute z-50 left-0 top-0 flex w-full items-center justify-between px-20 py-6 bg-transparent"
                >
                    <div className="flex item-center justify-center gap-3">
                        <motion.img
                            animate={{ y: [0, -10, 0] }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            src={ypcLogo}
                            alt=""
                            width={60}
                            height={40}
                        />

                        <motion.img
                            animate={{ y: [0, -10, 0] }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            src={rplLogo}
                            alt=""
                            width={40}
                            height={40}
                        />
                    </div>
                    <ul className="flex gap-6">
                        <li>
                            <a
                                href="#beranda"
                                className="text-black-200 text-xl font-medium px-2 hover:text-blue-600 transition"
                            >
                                Beranda
                            </a>
                        </li>
                        <li>
                            <a
                                href="#profil"
                                className="text-black-200 text-xl px-2 hover:text-blue-600 font-medium transition"
                            >
                                Profil
                            </a>
                        </li>
                        <li>
                            <a
                                href="#prestasi"
                                className="text-black-200 text-xl px-2 hover:text-blue-600 font-medium transition"
                            >
                                Prestasi
                            </a>
                        </li>
                        <li>
                            <a
                                href="#project"
                                className="text-black-200 text-xl px-2 hover:text-blue-600 font-medium transition"
                            >
                                Project
                            </a>
                        </li>
                        <li>
                            <a
                                href="#galerie"
                                className="text-black-200 text-xl px-2 hover:text-blue-600 font-medium transition"
                            >
                                Galeri
                            </a>
                        </li>
                        <li>
                            <a
                                href="#partnership"
                                className="text-black-200 text-xl px-2 hover:text-blue-600 font-medium transition"
                            >
                                Kemitraan
                            </a>
                        </li>
                    </ul>
                    <button className="group h-[45px] w-[130px] flex items-center gap-3 rounded-full border border-white bg-transparent justify-center cursor-pointer hover:bg-blue-500 hover:border-blue-500 transition duration-300">
                        <div className="text-white text-lg-1 font-medium transition duration-300 ease-in-out group-hover:text-blue-100">
                            SPMB
                        </div>
                        <div className="h-[40px] w-[40px] flex items-center justify-center rounded-full border-0 bg-white group-hover:bg-white transition duration-300 ease-in-out">
                            <i
                                className="fi fi-rr-arrow-small-up text-blue-500 group-hover:text-blue-500 rotate-50 transition duration-300 ease-in-out"
                                style={{ fontSize: "24px" }}
                            ></i>
                        </div>
                    </button>
                </motion.nav>

                {/* Hero Section */}
                <section
                    id="beranda"
                    className="relative z-10 flex flex-row items-center justify-between px-20 py-5 pt-32"
                >
                    {/* Kiri: Penjelasan */}

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className=" flex flex-col flex-1 px-5 py-5 mb-10 md:mb-0 mr-2 bg-gradient-to-br to-white rounded-2xl shadow-lg"
                    >
                        {/* ...isi kiri... */}
                        <h1 className="text-4xl font-bold text-white mb-6 drop-shadow-lg">
                            <span className="text-black">
                                Bangun masa depan
                            </span>{" "}
                            <span className="text-blue-700">digitalmu</span>{" "}
                            <span className="text-black">bersama</span>{" "}
                            <span className="text-blue-700">PPLG</span>{" "}
                            <span className="text-black">yang kreatif dan</span>{" "}
                            <span className="text-blue-700">inovatif.</span>
                        </h1>
                        <p className="text-base text-gray-600 mb-4 max-w">
                            {/* {hero} */}
                            Jurusan Pengembangan Perangkat Lunak dan Gim (PPLG)
                            adalah pilihan tepat bagi kamu yang ingin
                            menjelajahi dunia teknologi dengan cara seru dan
                            penuh kreativitas. Di sini kamu tidak hanya belajar
                            coding, tapi juga bagaimana mengubah ide sederhana
                            menjadi aplikasi yang bermanfaat atau gim yang
                            menarik untuk dimainkan. Kurikulumnya membekali
                            siswa dengan keterampilan pemrograman, desain
                            antarmuka, pengelolaan basis data, hingga pembuatan
                            gim modern.Selain keterampilan teknis, PPLG juga
                            melatih kemampuan berpikir kritis, kerja sama tim,
                            dan pemecahan masalah nyata melalui solusi digital.
                            Dengan bekal ini, lulusan PPLG siap berkarier
                            sebagai software developer, game developer, UI/UX
                            designer, maupun technopreneur yang berperan penting
                            dalam membangun masa depan dunia digital.
                        </p>
                        <div className="flex gap-2">
                            <button className="px-5 py-2 bg-blue-500 text-white rounded-full border border-transparent font-semibold hover:border hover:border-blue-500 hover:bg-white hover:text-blue-500 cursor-pointer transition duration-300">
                                Daftar Sekarang
                            </button>
                            <button className="group h-[45px] w-[45px] border border-blue-500 text-blue-500 rounded-full font-semibold hover:bg-blue-500 hover:text-white transition cursor-pointer">
                                <i
                                    className="fi fi-rr-arrow-small-right group-hover:text-white rotate-90 transition"
                                    style={{ fontSize: "28px" }}
                                ></i>
                            </button>
                        </div>
                        <div className="absolute right-8 bottom-5">
                            <i class="fi fi-ss-star-christmas text-blue-500"></i>
                        </div>
                    </motion.div>

                    {/* Kanan: Gambar */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex flex-1 justify-center w-full -mt-10"
                    >
                        {/* ...isi kanan... */}
                        <img
                            src={siswa}
                            alt="Hero"
                            style={{ height: "400px", width: "100%" }}
                            className="w-full rounded-2xl object-cover"
                        />
                    </motion.div>
                </section>

                {/* Profil Section */}
                <motion.section
                    id="profil"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8 }}
                    className="relative z-10 flex flex-row items-center px-20 py-5 mt-40 mb-10"
                >
                    <div className="absolute -z-10 bottom-5 -left-40 w-[600px] h-[550px] rounded-full bg-gradient-to-br from-blue-300 via-blue-300 to-white opacity-60 blur-3xl z-0"></div>
                    <div className="relative flex-1 z-10 flex flex-col items-center justify-center w-full -mt-10">
                        <h1 className="text-4xl font-semibold text-center p-3 max-w-sm">
                            Mengapa Harus{" "}
                            <span className="text-blue-500">PPLG</span> di{" "}
                            <span className="text-blue-500">
                                SMK YPC Tasikmalaya?
                            </span>
                        </h1>
                        <p className="font-base text-gray-500 text-center max-w-sm mb-3">
                            Raih potensi terbaikmu dan temukan berbagai peluang
                            di dunia digital yang sesuai dengan keterampilan,
                            minat, dan cita-citamu.
                        </p>
                        <div className="relative flex items-center flex-rows justify-center mt-3">
                            {/* Lingkaran border di belakang gambar */}
                            <div className="absolute w-[170px] h-[170px] rounded-full border-1 border-blue-300 -z-10"></div>
                            <div className="absolute w-[210px] h-[210px] rounded-full border-1 border-blue-300 -z-10"></div>
                            <div className="absolute w-[250px] h-[250px] rounded-full border-1 border-blue-300 -z-10"></div>
                            <div className="absolute w-[250px] h-[250px] rounded-full bg-gradient-to-t from-blue-300 via-blue-100 to-white blur-2xl -z-10"></div>

                            <motion.img
                                src={pplgLogo}
                                alt="Profil"
                                style={{ height: "260px" }}
                                animate={{ y: [0, -10, 0] }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                // className="relative z-10 rounded-full bg-white object-contain"
                            />
                        </div>
                    </div>
                    <div className="relative flex-1 px-5 py-5 mb-10 md:mb-0 mr-2 bg-blue-100 rounded-2xl shadow-lg border border-blue-500">
                        <div className="absolute -z-10 w-[780px] h-[600px] bg-blue-300 rounded-full bg-gradient-to-br from-blue-100 to-blue-100 blur-3xl -top-20 -right-20 shadow-lg"></div>
                        <div className="absolute right-30 top-8">
                            <i class="fi fi-ss-star-christmas text-blue-500"></i>
                        </div>
                        <div className="absolute let-30 bottom-8">
                            <i class="fi fi-ss-star-christmas text-blue-500"></i>
                        </div>
                        <div className="flex flex-row gap-3">
                            <div className="flex-0">
                                <button className="bg-white w-[55px] h-[55px] rounded-full flex items-center justify-center shadow-md">
                                    <span
                                        className="text-lg"
                                        style={{ fontSize: "25px" }}
                                    >
                                        ?
                                    </span>
                                </button>
                            </div>
                            <div className="flex-1/4 mb-20">
                                <h2 className="text-2xl font-semibold text-black mb-4 max-w-sm">
                                    Apa sih yang bikin jurusan{" "}
                                    <span className="text-blue-500">PPLG</span>{" "}
                                    diminati{" "}
                                    <span className="text-blue-500">
                                        banyak siswa
                                    </span>
                                    ?
                                </h2>
                                <p className="text-base text-gray-600">
                                    PPLG (Pengembangan Perangkat Lunak dan Gim)
                                    adalah salah satu jurusan di SMK YPC
                                    Tasikmalaya yang berfokus pada dunia
                                    teknologi digital. Di jurusan ini, kamu akan
                                    belajar bagaimana merancang, membuat, dan
                                    mengembangkan berbagai jenis aplikasi,
                                    website, hingga gim interaktif yang
                                    bermanfaat. Tidak hanya belajar teori, di
                                    PPLG kamu juga akan langsung terjun ke dalam
                                    proyek nyata, berkolaborasi dalam tim, dan
                                    memecahkan tantangan yang mirip dengan dunia
                                    kerja. Menariknya lagi, PPLG aktif mengikuti
                                    berbagai kompetisi seperti Lomba Kompetensi
                                    Siswa (LKS), dan telah berhasil meraih
                                    banyak prestasi mulai dari tingkat kabupaten
                                    hingga nasional.
                                </p>
                            </div>
                        </div>
                        <div className="absolute -bottom-10 right-5 ">
                            <div className="h-[100px] w-[450px] px-3 py-5 bg-white shadow-lg text-black rounded-3xl font-semibold">
                                <div className="flex flex-row items-center gap-3">
                                    <button className="bg-white w-[55px] h-[55px] rounded-full flex items-center justify-center shadow-md">
                                        <span
                                            className="text-lg"
                                            style={{ fontSize: "25px" }}
                                        >
                                            ?
                                        </span>
                                    </button>
                                    <div className="flex-1">
                                        <span className="text-2xl">FYI</span>{" "}
                                        <br />
                                        <span className="text-gray-600 font-base">
                                            SMK YPC Tasikmalaya Langganan Juara
                                            LKS Loh,
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* prestasi Section */}
                <motion.section
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8 }}
                    id="prestasi"
                    className="relative z-10 flex flex-col px-20 py-5 mt-25"
                >
                    <div className="absolute -z-5 -bottom-20 -right-40 w-[600px] h-[600px] rounded-full bg-gradient-to-l from-blue-300 via-blue-100 to-white opacity-60 blur-3xl z-0"></div>

                    <h1 className="leading-[2] font-semibold text-5xl text-transparent bg-clip-text bg-gradient-to-r from-black via-blue-500 to-blue-100">
                        Prestasi Gemilang dari Talenta PPLG
                    </h1>
                    <p className="font-base text-2xl max-w-6xl text-gray-600 z-6">
                        Merangkum jejak prestasi siswa PPLG sebagai generasi
                        unggul di era teknologi. Setiap langkah, setiap karya,
                        adalah bukti bahwa siswa PPLG terus berkembang dan
                        menorehkan prestasi tanpa batas
                    </p>
                    <div className="grid grid-cols-3 md:grid-cols-3 sm:grid-cols-1 mt-8 gap-8">
                        {/* Card 1 */}
                        <motion.div
                            whileHover={{
                                scale: 1.05,
                                boxShadow:
                                    "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
                            }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="relative border-2 border-gray-200 shadow-lg bg-white rounded-2xl overflow-hidden flex flex-col items-center"
                        >
                            <img
                                src={prestasi}
                                alt="Prestasi 1"
                                className="w-full h-56 object-cover"
                            />
                            <div className="absolute bg-gray-100 rounded-r-2xl w-80 left-0 top-40 p-3 flex flex-row items-center">
                                <div className="flex flex-1/3 h-[60px] w-[60px] rounded-full items-center justify-center bg-blue-100 text-white text-3xl mr-3">
                                    <i
                                        class="fi fi-rs-trophy-star text-blue-500"
                                        style={{ fontSize: "24px" }}
                                    ></i>
                                </div>
                                <div className="relative flex flex-col">
                                    <h2 className="text-lg font-semibold mb-2 text-black">
                                        Juara 1
                                    </h2>
                                    <p className="font-base text-sm -mt-2 text-gray-500">
                                        IT Software Solution For Business{" "}
                                        <span className="text-blue-500">
                                            Tingkat Kabupaten
                                        </span>
                                    </p>
                                    <div className="absolute right-0 top-0">
                                        <i class="fi fi-ss-star-christmas text-blue-500"></i>
                                    </div>
                                </div>
                            </div>
                            <p className="text-gray-600 text-sm mt-10 px-3 py-3">
                                <span className="text-blue-500">
                                    Prestasi gemilang
                                </span>{" "}
                                ini berhasil diraih oleh{" "}
                                <span className="text-blue-500">
                                    Rafi Alwan Nugraha
                                </span>
                                , yang menunjukkan kemampuan luar biasa dalam
                                bidang IT Software Solution for Business pada
                                kompetisi tingkat kabupaten.
                            </p>
                        </motion.div>
                        {/* Card 2 */}
                        <motion.div
                            whileHover={{
                                scale: 1.05,
                                boxShadow:
                                    "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
                            }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="relative border-2 border-gray-200 shadow-lg bg-white rounded-2xl overflow-hidden flex flex-col items-center"
                        >
                            <img
                                src={prestasi}
                                alt="Prestasi 1"
                                className="w-full h-56 object-cover"
                            />
                            <div className="absolute bg-gray-100 rounded-r-2xl w-80 left-0 top-40 p-3 flex flex-row items-center">
                                <div className="flex flex-1/3 h-[60px] w-[60px] rounded-full items-center justify-center bg-blue-100 text-white text-3xl mr-3">
                                    <i
                                        class="fi fi-rs-trophy-star text-blue-500"
                                        style={{ fontSize: "24px" }}
                                    ></i>
                                </div>
                                <div className="relative flex flex-col">
                                    <h2 className="text-lg font-semibold mb-2 text-black">
                                        Juara 1
                                    </h2>
                                    <p className="font-base text-sm -mt-2 text-gray-500">
                                        IT Software Solution For Business{" "}
                                        <span className="text-blue-500">
                                            Tingkat Kabupaten
                                        </span>
                                    </p>
                                    <div className="absolute right-0 top-0">
                                        <i class="fi fi-ss-star-christmas text-blue-500"></i>
                                    </div>
                                </div>
                            </div>
                            <p className="text-gray-600 text-sm mt-10 px-3 py-3">
                                <span className="text-blue-500">
                                    Prestasi gemilang
                                </span>{" "}
                                ini berhasil diraih oleh{" "}
                                <span className="text-blue-500">
                                    Rafi Alwan Nugraha
                                </span>
                                , yang menunjukkan kemampuan luar biasa dalam
                                bidang IT Software Solution for Business pada
                                kompetisi tingkat kabupaten.
                            </p>
                        </motion.div>
                        {/* Card 3 */}
                        <motion.div
                            whileHover={{
                                scale: 1.05,
                                boxShadow:
                                    "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
                            }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="relative border-2 border-gray-200 shadow-lg bg-white rounded-2xl overflow-hidden flex flex-col items-center"
                        >
                            <img
                                src={prestasi}
                                alt="Prestasi 1"
                                className="w-full h-56 object-cover"
                            />
                            <div className="absolute bg-gray-100 rounded-r-2xl w-80 left-0 top-40 p-3 flex flex-row items-center">
                                <div className="flex flex-1/3 h-[60px] w-[60px] rounded-full items-center justify-center bg-blue-100 text-white text-3xl mr-3">
                                    <i
                                        class="fi fi-rs-trophy-star text-blue-500"
                                        style={{ fontSize: "24px" }}
                                    ></i>
                                </div>
                                <div className="relative flex flex-col">
                                    <h2 className="text-lg font-semibold mb-2 text-black">
                                        Juara 1
                                    </h2>
                                    <p className="font-base text-sm -mt-2 text-gray-500">
                                        IT Software Solution For Business{" "}
                                        <span className="text-blue-500">
                                            Tingkat Kabupaten
                                        </span>
                                    </p>
                                    <div className="absolute right-0 top-0">
                                        <i class="fi fi-ss-star-christmas text-blue-500"></i>
                                    </div>
                                </div>
                            </div>
                            <p className="text-gray-600 text-sm mt-10 px-3 py-3">
                                <span className="text-blue-500">
                                    Prestasi gemilang
                                </span>{" "}
                                ini berhasil diraih oleh{" "}
                                <span className="text-blue-500">
                                    Rafi Alwan Nugraha
                                </span>
                                , yang menunjukkan kemampuan luar biasa dalam
                                bidang IT Software Solution for Business pada
                                kompetisi tingkat kabupaten.
                            </p>
                        </motion.div>
                    </div>
                    <button className="group mt-5 w-45 h-12 flex flex-row mx-auto items-center justify-between bg-white border-2 border-blue-500 rounded-full cursor-pointer hover:bg-blue-500 hover:text-white transition duration-300">
                        <span className="px-4 font-semibold text-blue-500 group-hover:text-white transition duration-300">
                            Lihat Semua
                        </span>
                        <div className=" h-[40px] w-[40px] rounded-full items-center justify-center bg-blue-500 rotate-45 text-white text-3xl mr-3 group-hover:bg-white transition duration-300">
                            <i
                                class="fi fi-rr-arrow-small-up text-blue-white group-hover:text-blue-500"
                                style={{ fontSize: "24px" }}
                            ></i>
                        </div>
                    </button>
                </motion.section>

                {/* Project Section */}
                <motion.section
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8 }}
                    id="project"
                    className="relative z-10 flex flex-col px-20 py-5 items-center justify-center mt-15"
                >
                    <div className="absolute -z-5 -bottom-20 -left-40 w-[500px] h-[500px] rounded-full bg-gradient-to-l from-blue-300 via-blue-100 to-white opacity-60 blur-3xl -z-1"></div>

                    <h1
                        className=" relative text-5xl font-semibold max-w-2xl text-center"
                        style={{ lineHeight: "60px" }}
                    >
                        <span className="text-blue-500">Menghadirkan</span>{" "}
                        Solusi Kreatif Melalui{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-blue-600 to-blue-300">
                            Proyek Akhir
                        </span>
                        <div className="absolute left-0 -top-9">
                            <i
                                class="fi fi-ss-star-christmas text-blue-500"
                                style={{ fontSize: "15px" }}
                            ></i>
                        </div>
                        <div className="absolute right-15 top-10">
                            <i
                                class="fi fi-ss-star-christmas text-blue-500"
                                style={{ fontSize: "15px" }}
                            ></i>
                        </div>
                    </h1>
                    <p className="font-base text-gray-600 text-center max-w-sm mt-3">
                        Wujud nyata inovasi dan solusi teknologi terbaik dari
                        PPLG.
                    </p>
                    <div className="flex mt-10">
                        <ul className="flex gap-10">
                            <li className="flex flex-row border-b-2 border-transparent items-center justify-center gap-0 text-gray-600 hover:text-blue-500 hover:border-b-2 hover:border-blue-500 hover:bg-gradient-to-t hover:from-blue-100 hover:via-blue-50 hover:to-white transition duration-500">
                                <i class="fi fi-rs-smartphone mt-1"></i>
                                <a
                                    href="#"
                                    className="text-black-200 font-base px-2"
                                >
                                    Mobile
                                </a>
                            </li>
                            <li className="flex flex-row border-b-2 border-transparent items-center justify-center gap-0 text-gray-600 hover:text-blue-500 hover:border-b-2 hover:border-blue-500 hover:bg-gradient-to-t hover:from-blue-100 hover:via-blue-50 hover:to-white transition duration-500">
                                <i class="fi fi-rs-globe mt-1"></i>
                                <a
                                    href="#"
                                    className="text-black-200 font-base px-2"
                                >
                                    Website
                                </a>
                            </li>
                            <li className="flex flex-row border-b-2 border-transparent items-center justify-center gap-0 text-gray-600 hover:text-blue-500 hover:border-b-2 hover:border-blue-500 hover:bg-gradient-to-t hover:from-blue-100 hover:via-blue-50 hover:to-white transition duration-500">
                                <i class="fi fi-rs-console-controller mt-1"></i>
                                <a
                                    href="#"
                                    className="text-black-200 font-base px-2"
                                >
                                    Game
                                </a>
                            </li>
                            <li className="flex flex-row border-b-2 border-transparent items-center justify-center gap-0 text-gray-600 hover:text-blue-500 hover:border-b-2 hover:border-blue-500 hover:bg-gradient-to-t hover:from-blue-100 hover:via-blue-50 hover:to-white transition duration-500">
                                <i class="fi fi-rr-rocket-lunch mt-1"></i>
                                <a
                                    href="#"
                                    className="text-black-200 font-base px-2"
                                >
                                    IOT Project
                                </a>
                            </li>
                            <li className="flex flex-row border-b-2 border-transparent items-center justify-center gap-0 text-gray-600 hover:text-blue-500 hover:border-b-2 hover:border-blue-500 hover:bg-gradient-to-t hover:from-blue-100 hover:via-blue-50 hover:to-white transition duration-500">
                                <i class="fi fi-rr-layout-fluid mt-1"></i>
                                <a
                                    href="#"
                                    className="text-black-200 font-base px-2"
                                >
                                    UI UX Design
                                </a>
                            </li>
                            <li className="flex flex-row border-b-2 border-transparent items-center justify-center gap-0 text-gray-600 hover:text-blue-500 hover:border-b-2 hover:border-blue-500 hover:bg-gradient-to-t hover:from-blue-100 hover:via-blue-50 hover:to-white transition duration-500">
                                <i class="fi fi-rs-computer mt-1"></i>
                                <a
                                    href="#"
                                    className="text-black-200 font-base px-2"
                                >
                                    Desktop
                                </a>
                            </li>
                        </ul>
                    </div>
                    {/* card project */}
                    <div className="grid grid-cols-3 md:grid-cols-3 sm:grid-cols-1 mt-8 gap-8">
                        <motion.div
                            whileHover={{
                                scale: 1.05,
                                boxShadow:
                                    "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
                            }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="relative border-2 w-95 border-gray-200 shadow-lg bg-white rounded-2xl overflow-hidden flex flex-col"
                        >
                            <img
                                src={prestasi}
                                alt="Prestasi 1"
                                className="w-full h-40 object-cover rounded-b-2xl"
                            />
                            <div className="body px-3 py-2">
                                <h1 className="text-md font-semibold text-black-500">
                                    FinTrack: Kendali Keuangan di Ujung Jari
                                </h1>
                                <p className="font-base text-gray-600 text-sm">
                                    Aplikasi ini mempermudah pengguna dalam
                                    mengatur pemasukan, pengeluaran, dan
                                    tabungan dengan tampilan yang sederhana
                                    namun fungsional.
                                </p>
                            </div>
                            <div className="flex flex-row justify-between items-center px-3 mb-3">
                                <div className="flex flex-wrap gap-1">
                                    <button className="bg-transparent text-gray-500 border rounded-2xl border-gray-400 text-sm py-1 px-2">
                                        Laravel
                                    </button>
                                    <button className="bg-transparent text-gray-500 border rounded-2xl border-gray-400 text-sm py-1 px-2">
                                        React
                                    </button>
                                </div>
                                <div className="flex flex-row items-center justify-center">
                                    <button className="mr-2 pt-1 rounded cursor-pointer">
                                        <i
                                            class="fi fi-brands-github text-gray-500 hover:text-black transition duration-300"
                                            style={{ fontSize: "25px" }}
                                        ></i>
                                    </button>
                                    <button className="group w-26 h-8 px-2 flex flex-row items-center justify-between bg-white border-2 border-blue-500 rounded-full cursor-pointer hover:bg-blue-500 hover:text-white transition duration-300">
                                        <span className=" font-semibold text-blue-500 group-hover:text-white transition duration-300">
                                            Preview
                                        </span>
                                        <div className="-mr-1 h-[25px] w-[25px] flex rounded-full items-center justify-center bg-blue-500 rotate-45 text-white group-hover:bg-white transition duration-300">
                                            <i
                                                class="fi fi-rr-arrow-small-up text-blue-white group-hover:text-blue-500"
                                                style={{ fontSize: "15px" }}
                                            ></i>
                                        </div>
                                    </button>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            whileHover={{
                                scale: 1.05,
                                boxShadow:
                                    "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
                            }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="relative border-2 w-95 border-gray-200 shadow-lg bg-white rounded-2xl overflow-hidden flex flex-col"
                        >
                            <img
                                src={prestasi}
                                alt="Prestasi 1"
                                className="w-full h-40 object-cover rounded-b-2xl"
                            />
                            <div className="body px-3 py-2">
                                <h1 className="text-md font-semibold text-black-500">
                                    FinTrack: Kendali Keuangan di Ujung Jari
                                </h1>
                                <p className="font-base text-gray-600 text-sm">
                                    Aplikasi ini mempermudah pengguna dalam
                                    mengatur pemasukan, pengeluaran, dan
                                    tabungan dengan tampilan yang sederhana
                                    namun fungsional.
                                </p>
                            </div>
                            <div className="flex flex-row justify-between items-center px-3 mb-3">
                                <div className="flex flex-wrap gap-1">
                                    <button className="bg-transparent text-gray-500 border rounded-2xl border-gray-400 text-sm py-1 px-2">
                                        Laravel
                                    </button>
                                    <button className="bg-transparent text-gray-500 border rounded-2xl border-gray-400 text-sm py-1 px-2">
                                        React
                                    </button>
                                </div>
                                <div className="flex flex-row items-center justify-center">
                                    <button className="mr-2 pt-1 rounded cursor-pointer">
                                        <i
                                            class="fi fi-brands-github text-gray-500 hover:text-black transition duration-300"
                                            style={{ fontSize: "25px" }}
                                        ></i>
                                    </button>
                                    <button className="group w-26 h-8 px-2 flex flex-row items-center justify-between bg-white border-2 border-blue-500 rounded-full cursor-pointer hover:bg-blue-500 hover:text-white transition duration-300">
                                        <span className=" font-semibold text-blue-500 group-hover:text-white transition duration-300">
                                            Preview
                                        </span>
                                        <div className="-mr-1 h-[25px] w-[25px] flex rounded-full items-center justify-center bg-blue-500 rotate-45 text-white group-hover:bg-white transition duration-300">
                                            <i
                                                class="fi fi-rr-arrow-small-up text-blue-white group-hover:text-blue-500"
                                                style={{ fontSize: "15px" }}
                                            ></i>
                                        </div>
                                    </button>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            whileHover={{
                                scale: 1.05,
                                boxShadow:
                                    "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
                            }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="relative border-2 w-95 border-gray-200 shadow-lg bg-white rounded-2xl overflow-hidden flex flex-col"
                        >
                            <img
                                src={prestasi}
                                alt="Prestasi 1"
                                className="w-full h-40 object-cover rounded-b-2xl"
                            />
                            <div className="body px-3 py-2">
                                <h1 className="text-md font-semibold text-black-500">
                                    FinTrack: Kendali Keuangan di Ujung Jari
                                </h1>
                                <p className="font-base text-gray-600 text-sm">
                                    Aplikasi ini mempermudah pengguna dalam
                                    mengatur pemasukan, pengeluaran, dan
                                    tabungan dengan tampilan yang sederhana
                                    namun fungsional.
                                </p>
                            </div>
                            <div className="flex flex-row justify-between items-center px-3 mb-3">
                                <div className="flex flex-wrap gap-1">
                                    <button className="bg-transparent text-gray-500 border rounded-2xl border-gray-400 text-sm py-1 px-2">
                                        Laravel
                                    </button>
                                    <button className="bg-transparent text-gray-500 border rounded-2xl border-gray-400 text-sm py-1 px-2">
                                        React
                                    </button>
                                </div>
                                <div className="flex flex-row items-center justify-center">
                                    <button className="mr-2 pt-1 rounded cursor-pointer">
                                        <i
                                            class="fi fi-brands-github text-gray-500 hover:text-black transition duration-300"
                                            style={{ fontSize: "25px" }}
                                        ></i>
                                    </button>
                                    <button className="group w-26 h-8 px-2 flex flex-row items-center justify-between bg-white border-2 border-blue-500 rounded-full cursor-pointer hover:bg-blue-500 hover:text-white transition duration-300">
                                        <span className=" font-semibold text-blue-500 group-hover:text-white transition duration-300">
                                            Preview
                                        </span>
                                        <div className="-mr-1 h-[25px] w-[25px] flex rounded-full items-center justify-center bg-blue-500 rotate-45 text-white group-hover:bg-white transition duration-300">
                                            <i
                                                class="fi fi-rr-arrow-small-up text-blue-white group-hover:text-blue-500"
                                                style={{ fontSize: "15px" }}
                                            ></i>
                                        </div>
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                    <button className="group mt-5 w-45 h-12 flex flex-row mx-auto items-center justify-between bg-white border-2 border-blue-500 rounded-full cursor-pointer hover:bg-blue-500 hover:text-white transition duration-300">
                        <span className="px-4 font-semibold text-blue-500 group-hover:text-white transition duration-300">
                            Lihat Semua
                        </span>
                        <div className=" h-[40px] w-[40px] rounded-full items-center justify-center bg-blue-500 rotate-45 text-white text-3xl mr-3 group-hover:bg-white transition duration-300">
                            <i
                                class="fi fi-rr-arrow-small-up text-blue-white group-hover:text-blue-500"
                                style={{ fontSize: "24px" }}
                            ></i>
                        </div>
                    </button>
                </motion.section>

                {/* gallery section */}
                <motion.section
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8 }}
                    id="gallerie"
                    className="relative z-10 flex flex-col px-20 py-5 mt-15"
                >
                    <h1
                        className="relative text-5xl font-semibold max-w-2xl left-0"
                        style={{ lineHeight: "60px" }}
                    >
                        Galeri <span className="text-blue-500">Aktivitas</span>{" "}
                        & Karya <span className="text-blue-500">PPLG</span>
                    </h1>
                    <div className="relative w-full h-120 rounded-2xl overflow-hidden mt-5">
                        <img
                            src={galeri7}
                            className="w-full h-full object-cover"
                            alt=""
                        />
                        <div
                            className="absolute h-45 bottom-0 left-0 right-0 bg-white rounded-2xl p-4"
                            style={{
                                backdropFilter: "blur(15px)",
                                backgroundColor: "rgba(0, 0, 0, 0.1)",
                            }}
                        >
                            <h1 className="text-white text-4xl font-semibold mb-1">
                                Kegiatan Uji Kompetensi Siswa PPLG.
                            </h1>
                            <p className="text-gray-300 text-md max-w-2xl">
                                Lorem ipsum dolor sit amet, consectetur
                                adipiscing elit. Sed vitae purus vitae lectus
                                feugiat euismod. Curabitur vehicula justo ac
                                dolor faucibus, at iaculis erat posuere. Nullam
                                finibus erat sed neque varius tincidunt.
                                Vestibulum tristique magna vel ligula hendrerit,
                                sit amet suscipit est bibendum. Proin ultrices,
                                turpis in facilisis aliquet, turpis risus
                                faucibus metus,{" "}
                            </p>
                        </div>
                    </div>
                    <div className="grid grid-cols-3 gap-5 mt-8">
                        <motion.div
                            whileHover={{
                                scale: 1.05,
                                boxShadow:
                                    "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
                            }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="relative shadow-lg rounded-3xl shadow-lg"
                        >
                            <img
                                src={galeri1}
                                alt="Galeri 1"
                                className="w-full h-50 object-cover rounded-3xl"
                            />
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileHover={{ opacity: 1 }}
                                transition={{ duration: 0.3 }}
                                className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-3xl p-6 flex flex-col justify-end"
                            >
                                <h3 className="text-xl font-semibold text-white mb-2">
                                    Kegiatan Workshop UI/UX
                                </h3>
                                <p className="text-sm text-gray-200">
                                    Workshop desain antarmuka pengguna bersama
                                    para expert dari industri teknologi
                                </p>
                            </motion.div>
                        </motion.div>
                        <motion.div
                            whileHover={{
                                scale: 1.05,
                                boxShadow:
                                    "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
                            }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="relative shadow-lg rounded-3xl shadow-lg"
                        >
                            <img
                                src={galeri2}
                                alt="Galeri 1"
                                className="w-full h-50 object-cover rounded-3xl"
                            />
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileHover={{ opacity: 1 }}
                                transition={{ duration: 0.3 }}
                                className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-3xl p-6 flex flex-col justify-end"
                            >
                                <h3 className="text-xl font-semibold text-white mb-2">
                                    Kegiatan Workshop UI/UX
                                </h3>
                                <p className="text-sm text-gray-200">
                                    Workshop desain antarmuka pengguna bersama
                                    para expert dari industri teknologi
                                </p>
                            </motion.div>
                        </motion.div>
                        <motion.div
                            whileHover={{
                                scale: 1.05,
                                boxShadow:
                                    "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
                            }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="relative shadow-lg rounded-3xl shadow-lg"
                        >
                            <img
                                src={galeri3}
                                alt="Galeri 1"
                                className="w-full h-50 object-cover rounded-3xl"
                            />
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileHover={{ opacity: 1 }}
                                transition={{ duration: 0.3 }}
                                className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-3xl p-6 flex flex-col justify-end"
                            >
                                <h3 className="text-xl font-semibold text-white mb-2">
                                    Kegiatan Workshop UI/UX
                                </h3>
                                <p className="text-sm text-gray-200">
                                    Workshop desain antarmuka pengguna bersama
                                    para expert dari industri teknologi
                                </p>
                            </motion.div>
                        </motion.div>
                        <motion.div
                            whileHover={{
                                scale: 1.05,
                                boxShadow:
                                    "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
                            }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="relative shadow-lg rounded-3xl shadow-lg"
                        >
                            <img
                                src={galeri4}
                                alt="Galeri 1"
                                className="w-full h-50 object-cover rounded-3xl"
                            />
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileHover={{ opacity: 1 }}
                                transition={{ duration: 0.3 }}
                                className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-3xl p-6 flex flex-col justify-end"
                            >
                                <h3 className="text-xl font-semibold text-white mb-2">
                                    Kegiatan Workshop UI/UX
                                </h3>
                                <p className="text-sm text-gray-200">
                                    Workshop desain antarmuka pengguna bersama
                                    para expert dari industri teknologi
                                </p>
                            </motion.div>
                        </motion.div>
                        <motion.div
                            whileHover={{
                                scale: 1.05,
                                boxShadow:
                                    "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
                            }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="relative shadow-lg rounded-3xl shadow-lg"
                        >
                            <img
                                src={galeri5}
                                alt="Galeri 1"
                                className="w-full h-50 object-cover rounded-3xl"
                            />
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileHover={{ opacity: 1 }}
                                transition={{ duration: 0.3 }}
                                className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-3xl p-6 flex flex-col justify-end"
                            >
                                <h3 className="text-xl font-semibold text-white mb-2">
                                    Kegiatan Workshop UI/UX
                                </h3>
                                <p className="text-sm text-gray-200">
                                    Workshop desain antarmuka pengguna bersama
                                    para expert dari industri teknologi
                                </p>
                            </motion.div>
                        </motion.div>
                        <motion.div
                            whileHover={{
                                scale: 1.05,
                                boxShadow:
                                    "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
                            }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="relative shadow-lg rounded-3xl shadow-lg"
                        >
                            <img
                                src={galeri6}
                                alt="Galeri 1"
                                className="w-full h-50 object-cover rounded-3xl"
                            />
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileHover={{ opacity: 1 }}
                                transition={{ duration: 0.3 }}
                                className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-3xl p-6 flex flex-col justify-end"
                            >
                                <h3 className="text-xl font-semibold text-white mb-2">
                                    Kegiatan Workshop UI/UX
                                </h3>
                                <p className="text-sm text-gray-200">
                                    Workshop desain antarmuka pengguna bersama
                                    para expert dari industri teknologi
                                </p>
                            </motion.div>
                        </motion.div>
                    </div>
                    <button className="group mt-5 w-55 h-12 flex flex-row mx-auto items-center justify-between bg-white border-2 border-blue-500 rounded-full cursor-pointer hover:bg-blue-500 hover:text-white transition duration-300">
                        <span className="px-4 font-semibold text-blue-500 group-hover:text-white transition duration-300">
                            Lihat Semua Foto
                        </span>
                        <div className=" h-[40px] w-[40px] rounded-full items-center justify-center bg-blue-500 rotate-45 text-white text-3xl mr-3 group-hover:bg-white transition duration-300">
                            <i
                                class="fi fi-rr-arrow-small-up text-blue-white group-hover:text-blue-500"
                                style={{ fontSize: "24px" }}
                            ></i>
                        </div>
                    </button>
                </motion.section>

                {/* partner section */}
                <motion.section
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8 }}
                    id="partnership"
                    className="relative z-10 flex flex-col items-center justify-center px-20 py-5 mt-15"
                >
                    <h1
                        className="relative text-5xl font-semibold max-w-xl text-center"
                        style={{ lineHeight: "60px" }}
                    >
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-700 to-blue-300">
                            Jembatan Menuju Dunia Kerja Nyata
                        </span>
                    </h1>
                    <p className="font-base text-lg text-gray-600 text-center max-w-3xl mt-3">
                        Sebanyak 11 perusahaan ternama telah menjalin kemitraan
                        dengan SMK YPC Tasikmalaya dan siap merekrut lulusan
                        terbaik kami sebagai bagian dari dunia kerja
                        profesional.
                    </p>
                    <div className="mt-8 overflow-hidden bg-white">
                        <div className="relative w-full">
                            <div className="w-[200%] inline-flex items-center">
                                {/* First set of logos */}
                                <div className="w-full flex justify-around items-center animate-infinite-scroll">
                                    <div className="partner-logo">
                                        <img
                                            src={chlorine}
                                            alt="Partner"
                                            className="w-16 h-16 object-contain"
                                        />
                                    </div>
                                    <div className="partner-logo">
                                        <img
                                            src={telkom}
                                            alt="Partner"
                                            className="w-16 h-16 object-contain"
                                        />
                                    </div>
                                    <div className="partner-logo">
                                        <img
                                            src={chlorine}
                                            alt="Partner"
                                            className="w-16 h-16 object-contain"
                                        />
                                    </div>
                                    <div className="partner-logo">
                                        <img
                                            src={telkom}
                                            alt="Partner"
                                            className="w-16 h-16 object-contain"
                                        />
                                    </div>
                                    <div className="partner-logo">
                                        <img
                                            src={chlorine}
                                            alt="Partner"
                                            className="w-16 h-16 object-contain"
                                        />
                                    </div>
                                </div>
                                {/* Duplicate set for seamless scrolling */}
                                <div className="w-full flex justify-around items-center animate-infinite-scroll">
                                    <div className="partner-logo">
                                        <img
                                            src={chlorine}
                                            alt="Partner"
                                            className="w-16 h-16 object-contain"
                                        />
                                    </div>
                                    <div className="partner-logo">
                                        <img
                                            src={telkom}
                                            alt="Partner"
                                            className="w-16 h-16 object-contain"
                                        />
                                    </div>
                                    <div className="partner-logo">
                                        <img
                                            src={chlorine}
                                            alt="Partner"
                                            className="w-16 h-16 object-contain"
                                        />
                                    </div>
                                    <div className="partner-logo">
                                        <img
                                            src={telkom}
                                            alt="Partner"
                                            className="w-16 h-16 object-contain"
                                        />
                                    </div>
                                    <div className="partner-logo">
                                        <img
                                            src={chlorine}
                                            alt="Partner"
                                            className="w-16 h-16 object-contain"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* section yuk invet */}
                <motion.section
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8 }}
                    className="z-10 px-20 py-5 mt-15 "
                >
                    <div className="relative z-10 px-20 py-20 shadow-lg rounded-3xl flex flex-col items-center justify-center w-full overflow-hidden">
                        <div className="absolute -z-10 -top-20 -left-10 w-[500px] h-[400px] rounded-full bg-gradient-to-b from-blue-400 via-blue-200 to-white opacity-60 blur-3xl"></div>

                        <div className="absolute -z-10 -top-20 -right-10 w-[500px] h-[200px] rounded-full bg-gradient-to-b from-blue-500 via-blue-200 to-white opacity-60 blur-3xl"></div>

                        <h1 className="text-4xl font-bold max-w-2xl text-center">
                            <span className="text-blue-900">Yuk,</span> gabung{" "}
                            <span className="text-blue-900">PPLG</span> di{" "}
                            <span className="text-blue-900">
                                SMK YPC Tasikmalaya
                            </span>
                            —belajar coding & teknologi dengan teman yang{" "}
                            <span className="text-blue-900">seru!</span>
                        </h1>
                        <p className="text-gray-600 pt-5 max-w-lg text-center pb-5">
                            Kembangkan potensimu seutuhnya dan jelajahi dunia
                            peluang di bidang teknologi yang sesuai dengan
                            bakat, minat, dan impianmu.
                        </p>
                        <div className="flex flex-row gap-2">
                            <div className=" border border-gray-300 rounded-full">
                                <div className="flex items-center justify-center py-5 px-20 -ml-25 gap-2">
                                    <i class="fi fi-ss-star-christmas text-blue-500"></i>
                                    <p className="text-gray-500 ">
                                        PPDB.smk-ypc.sch.id
                                    </p>
                                </div>
                            </div>
                            <button className="cursor-pointer rounded-full bg-blue-700 border border-transparent py-3 px-10 font-bold text-white hover:bg-white hover:border hover:border-blue-700 hover:text-blue-700 transition duration-300">
                                Daftar Sekarang
                            </button>
                        </div>
                    </div>
                </motion.section>

                {/* footer */}
                <motion.footer
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8 }}
                    className="relative z-10 flex flex-col px-20 py-5 items-start justify-center mt-15"
                >
                    <div className="absolute -z-10 -bottom-80 -right-40 w-[600px] h-[600px] rounded-full bg-gradient-to-b from-blue-700 via-blue-300 to-white opacity-60 blur-3xl"></div>

                    <div className="absolute -z-10 -bottom-60 -left-40 w-[500px] h-[500px] rounded-full bg-gradient-to-b from-blue-700 via-blue-300 to-white opacity-60 blur-3xl"></div>

                    <div className="absolute -z-10 -bottom-80 left-80 w-[400px] h-[600px] rounded-full bg-gradient-to-b from-blue-700 via-blue-300 to-white opacity-60 blur-3xl"></div>

                    <div className="w-full flex flex-rows justify-between mb-8">
                        <div className="flex flex-rows gap-2 items-center justify-center left-0">
                            <img
                                src={ypcLogo}
                                className="w-12 h-12 object-cover"
                                alt=""
                            />
                            <h2 className="text-2xl font-bold text-blue-700">
                                SMK YPC TASIKMALAYA
                            </h2>
                        </div>
                        <div className="flex flex-rows gap-8 items-center justify-center">
                            <a href="">
                                <i
                                    style={{ fontSize: "45px" }}
                                    class="fi fi-brands-instagram text-blue-900"
                                ></i>
                            </a>
                            <a href="">
                                <i
                                    style={{ fontSize: "45px" }}
                                    class="fi fi-brands-tik-tok text-blue-900"
                                ></i>
                            </a>
                            <a href="">
                                <i
                                    style={{ fontSize: "45px" }}
                                    class="fi fi-brands-youtube text-blue-900"
                                ></i>
                            </a>
                        </div>
                    </div>
                    <p className="font-base max-w-lg mb-8">
                        <span className="font-bold">Alamat:</span>
                        <span className="text-black">
                            Jl. Raya Mangunreja No. 73, Cikunten Singaparna
                            Tasikmalaya Jawa Barat 46414 Indonesia
                        </span>
                    </p>
                    <p className="font-base max-w-lg">
                        <span className="font-bold">Phone:</span>
                        <span className="text-black"> 62265546717</span>
                    </p>
                    <p className="font-base max-w-lg">
                        <span className="font-bold">WhatsApp:</span>
                        <span className="text-black"> 08112224563</span>
                    </p>
                    <p className="font-base max-w-lg">
                        <span className="font-bold">Email:</span>
                        <span className="text-black">
                            {" "}
                            smkypctasikmalaya@gmail.com
                        </span>
                    </p>
                    <p className="font-bold text-blue-900 mx-auto py-5">
                        &copy;2025 SMK YPC TASIKMALAYA
                    </p>
                </motion.footer>
            </div>
        </>
    );
}
export default App;
