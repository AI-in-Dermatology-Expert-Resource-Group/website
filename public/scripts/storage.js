// Only these keys belong to the learning site. Never clear an entire origin.
const ergStorage = (() => {
  const course = path => 'erg.' + path + '.learned.v1';
  const position = path => 'erg.lastTopic.' + path;
  const papers = 'erg.papers.saved';
  const tour = 'erg.learning.welcome.v1';
  const paths = ['general-ai', 'vision-language'];

  function read(key) {
    const list = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(list) ? [...new Set(list.filter(x => typeof x === 'string'))] : [];
  }
  function write(key, values) {
    localStorage.setItem(key, JSON.stringify([...values]));
  }
  function clear() {
    for (const key of [papers, tour, ...paths.map(course)]) localStorage.removeItem(key);
    for (const path of paths) sessionStorage.removeItem(position(path));
  }
  return {course, position, papers, tour, read, write, clear};
})();

(() => {
  const button = document.getElementById('manage-data');
  const dialog = document.getElementById('browser-data');
  const clear = document.getElementById('clear-data');
  if (!dialog.showModal) return;
  button.hidden = false;
  button.onclick = () => dialog.showModal();
  document.getElementById('keep-data').onclick = () => dialog.close();
  clear.onclick = () => {
    try {
      ergStorage.clear();
      dialog.close();
      location.reload();
    } catch {
      dialog.querySelector('[role="status"]').textContent =
        'Your browser blocked access. Clear this site’s data in your browser settings.';
    }
  };
})();
