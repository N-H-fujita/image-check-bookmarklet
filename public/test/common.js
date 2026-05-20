new Swiper('.swiper', {
  loop: true,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
});

window.addEventListener('load', () => {
  const productCode = document
    .querySelector('.product-code')
    ?.textContent
    .trim();

  const sliderImages = [...document.querySelectorAll('.swiper-slide img')];

  const uniqueImages = [
    ...new Map(sliderImages.map((img) => [img.src, img])).values(),
  ];

  const mainPattern = new RegExp(`^${productCode}_main\\.jpg$`, 'i');
  const featurePattern = new RegExp(`^${productCode}_sub\\d+\\.jpg$`, 'i');

  const mainImage = uniqueImages.find((img) => {
    const fileName = getFileName(img);
    return mainPattern.test(fileName);
  });

  const featureImages = uniqueImages.filter((img) => {
    const fileName = getFileName(img);
    return featurePattern.test(fileName);
  });

  const result = document.querySelector('#result');

  result.innerHTML = `
    <h2>チェック結果</h2>

    <p class="result-item">
      商品番号: <strong>${productCode}</strong>
    </p>

    <p class="result-item">
      スライダー内の画像数: ${uniqueImages.length}
    </p>

    <p class="result-item ${mainImage ? 'ok' : 'ng'}">
      メイン画像: ${mainImage ? 'あり' : 'なし'}
    </p>

    <p class="result-item ${featureImages.length > 0 ? 'ok' : 'ng'}">
      feature画像: ${
        featureImages.length > 0
          ? `${featureImages.length}枚`
          : 'ありません'
      }
    </p>

    <h3>画像ごとのチェック</h3>

    ${uniqueImages.map((img) => renderImageResult(img, productCode)).join('')}
  `;
});

function getFileName(img) {
  return img.src.split('/').pop();
}

function renderImageResult(img, productCode) {
  const fileName = getFileName(img);

  const isValidName =
    new RegExp(`^${productCode}_main\\.jpg$`, 'i').test(fileName) ||
    new RegExp(`^${productCode}_sub\\d+\\.jpg$`, 'i').test(fileName);

  const isValidWidth = img.naturalWidth === 500;
  const isValidHeight = img.naturalHeight === 500;

  return `
    <div class="result-item">
      <strong>${fileName}</strong><br>
      <span class="${isValidName ? 'ok' : 'ng'}">
        命名規則: ${isValidName ? 'OK' : 'NG'}
      </span><br>
      <span class="${isValidWidth ? 'ok' : 'ng'}">
        横幅: ${img.naturalWidth}px
      </span><br>
      <span class="${isValidHeight ? 'ok' : 'ng'}">
        高さ: ${img.naturalHeight}px
      </span>
    </div>
  `;
}