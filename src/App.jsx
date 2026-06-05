import React, { useState } from "react";
import { MainImageCheck } from "./checks/MainImageCheck";
import { SubImagesCheck } from "./checks/SubImagesCheck";
import Tabs from "./ui/Tabs";

export default function App({ onClose }) {

  const tabs = [
    { id: "tab1", label: "タブ1" },
    { id: "tab2", label: "タブ2" },
    { id: "tab3", label: "タブ3" },
  ];
  const [activeTab, setActiveTab] = useState(tabs[0]?.id);

  let sliderImages = [...document.querySelectorAll(".swiper-slide img")];

  /**
   * swiperのスライドがループしている場合、最初と最後に同じ画像が入るため、それを除外する
   * ※swiperのバージョンによっては、ループ用のスライドが存在しない場合もある。
   * 下記使用しており、この場合スライド存在しなかったのでコメントアウト
   * https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js"
   */
  // if (sliderImages.length >= 3) {
  //   sliderImages = sliderImages.slice(1, -1);
  // }

  const mainImage = sliderImages.find(img => /main/i.test(img.src));
  const subImages = sliderImages.filter(img => !/main/i.test(img.src));

  return (
    <div className="bc-modal">

      {/* ヘッダー */}
      <div className="bc-header">
        <h2 className="bc-title">画像チェック</h2>
        <button className="bc-close-button" onClick={onClose}>×</button>
      </div>

      {/* タブ */}
      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {/* コンテンツ */}
      <div className="bc-content">
        {activeTab === "tab1" && (<MainImageCheck image={mainImage} />)}
        {activeTab === "tab2" && (<SubImagesCheck images={subImages} />)}
        {activeTab === "tab3" && (<div>タブ3の内容</div>)}
      </div>

    </div>
  );
};
