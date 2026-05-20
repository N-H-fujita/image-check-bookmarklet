import React, { useState } from "react";
import Tabs from "./ui/Tabs";

export default function App({ onClose }) {

  const tabs = [
    { id: "tab1", label: "タブ1" },
    { id: "tab2", label: "タブ2" },
    { id: "tab3", label: "タブ3" },
  ];
  const [activeTab, setActiveTab] = useState(tabs[0]?.id);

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
        {activeTab === "tab1" && (<div>タブ1の内容</div>)}
        {activeTab === "tab2" && (<div>タブ2の内容</div>)}
        {activeTab === "tab3" && (<div>タブ3の内容</div>)}
      </div>

    </div>
  );
};
