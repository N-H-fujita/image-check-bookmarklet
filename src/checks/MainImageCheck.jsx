import React from "react";

const PRODUCT_CODE = document.querySelector(".product-code").textContent.trim();

export function MainImageCheck({ image }) {
  const { src, naturalWidth, naturalHeight } = image || {};

  const imageMatchInfo = src.match(/([^/]*)\.(jpg|jpeg|png|gif)/);
  const imageName = imageMatchInfo ? imageMatchInfo[1] : "unknownImageName";
  const imageNameWithExtension = imageMatchInfo ? imageMatchInfo[0] : "unknownImageName.jpg";

  const isValidImageName = imageName.includes(PRODUCT_CODE) && (imageName.match(/[A-Z]{3}[0-9]{3}/));
  const isValidWidth = naturalWidth == 500;
  const isValidHeight = naturalHeight == 500;

  return (
    <>
      <h3>メイン画像</h3>
      {!image && (<p>メイン画像が見つかりませんでした。</p>)}
      {image && (
        <div className="bc-content-item">
          <p>画像名：「<span style={{ color: isValidImageName ? "green" : "red" }}>{imageNameWithExtension}</span>」</p>
          <p>幅：「<span style={{ color: isValidWidth ? "green" : "red" }}>{naturalWidth}</span>」</p>
          <p>高さ：「<span style={{ color: isValidHeight ? "green" : "red" }}>{naturalHeight}</span>」</p>
          <img src={image.src} alt="メイン画像" />
        </div>
      )}
    </>
  );
}