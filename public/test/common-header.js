document.addEventListener('DOMContentLoaded', () => {

  const header = document.createElement('header');
  header.className = 'demo-header';
  header.innerHTML = `
    <nav class="demo-nav">
      <a href="./01-ok.html">01 OK</a>
      <a href="./02-no-feature.html">02 No Feature</a>
      <a href="./03-main-only.html">03 Main Only</a>
      <a href="./04-invalid-name.html">04 Invalid Name</a>
      <a href="./05-invalid-size.html">05 Invalid Size</a>
    </nav>
  `;

  document.body.prepend(header);
});