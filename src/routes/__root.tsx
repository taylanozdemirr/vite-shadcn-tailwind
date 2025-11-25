import Ayarlar from "@/app/ayarlar/Ayarlar";
import BiekKontrol from "@/app/biek-kontrol/BiekKontrol";
import Dashboard from "@/app/dashboard/Dashboard";
import Denetleme from "@/app/denetleme/Denetleme";
import GecmisTutanaklar from "@/app/gecmis-tutanaklar/GecmisTutanaklar";
import GenelKontrol from "@/app/genel-kontrol/GenelKontrol";
import MerkeziDenetleme from "@/app/merkezi-denetleme/MerkeziDenetleme";
import OnInceleme from "@/app/on-inceleme/OnInceleme";
import Tutanak from "@/app/tutanak/Tutanak";
import { Routes, Route } from "react-router-dom";

function Root() {
    return (
        <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/denetleme" element={<Denetleme />} />
            <Route path="/tutanak" element={<Tutanak />} />
            <Route path="/on-inceleme" element={<OnInceleme />} />
            <Route path="/merkezi-denetleme" element={<MerkeziDenetleme />} />
            <Route path="/biek-kontrol" element={<BiekKontrol />} />
            <Route path="/gecmis-tutanaklar" element={<GecmisTutanaklar />} />
            <Route path="/genel-kontrol" element={<GenelKontrol />} />
            <Route path="/ayarlar" element={<Ayarlar />} />
        </Routes>
    );
}

export default Root;
