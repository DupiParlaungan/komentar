const canvas = document.getElementById('pdfCanvas');
const ctx = canvas.getContext('2d');
const pageNumEl = document.getElementById('pageNum');
const pageCountEl = document.getElementById('pageCount');
const zoomControl = document.getElementById('zoom');
const docInfoList = document.getElementById('docInfo');
const dropzone = document.getElementById('dropzone');
const downloadBtn = document.getElementById('downloadCurrent');

let pdfDoc = null;
let currentPage = 1;
let scale = 1;
let rotation = 0;
let currentSource = null;

const workerSrc =
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;

document.getElementById('fileInput').addEventListener('change', (event) => {
  const file = event.target.files?.[0];
  if (!file) return;

  currentSource = file;
  const reader = new FileReader();
  reader.onload = async () => {
    const buffer = reader.result;
    await loadDocument({ data: new Uint8Array(buffer) });
    event.target.value = '';
  };
  reader.readAsArrayBuffer(file);
});

document.getElementById('openUrl').addEventListener('click', async () => {
  const url = document.getElementById('urlInput').value.trim();
  if (!url) return alert('Tempel URL PDF terlebih dahulu.');
  currentSource = url;
  await loadDocument(url);
});

document.getElementById('prevPage').addEventListener('click', () => {
  if (!pdfDoc || currentPage <= 1) return;
  renderPage(--currentPage);
});

document.getElementById('nextPage').addEventListener('click', () => {
  if (!pdfDoc || currentPage >= pdfDoc.numPages) return;
  renderPage(++currentPage);
});

zoomControl.addEventListener('input', () => {
  scale = Number(zoomControl.value) / 100;
  renderPage(currentPage);
});

['rotateLeft', 'rotateRight'].forEach((id, index) => {
  document.getElementById(id).addEventListener('click', () => {
    rotation += index === 0 ? -90 : 90;
    renderPage(currentPage);
  });
});

downloadBtn.addEventListener('click', () => {
  if (!currentSource) return alert('Belum ada dokumen yang dimuat.');
  if (currentSource instanceof File) {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(currentSource);
    link.download = currentSource.name || 'document.pdf';
    link.click();
  } else if (typeof currentSource === 'string') {
    window.open(currentSource, '_blank');
  }
});

['dragenter', 'dragover', 'dragleave', 'drop'].forEach((eventName) => {
  dropzone.addEventListener(eventName, (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (eventName === 'dragover') dropzone.classList.add('dragover');
    if (eventName === 'dragleave' || eventName === 'drop') {
      dropzone.classList.remove('dragover');
    }
  });
});

dropzone.addEventListener('drop', (e) => {
  const file = e.dataTransfer?.files?.[0];
  const isPdf = file &&
    (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf'));

  if (!isPdf) {
    alert('Harap drop file PDF.');
    return;
  }
  document.getElementById('fileInput').files = e.dataTransfer.files;
  const reader = new FileReader();
  reader.onload = async () => {
    currentSource = file;
    await loadDocument({ data: new Uint8Array(reader.result) });
  };
  reader.readAsArrayBuffer(file);
});

async function loadDocument(source) {
  try {
    pdfDoc = await pdfjsLib.getDocument(source).promise;
    currentPage = 1;
    scale = Number(zoomControl.value) / 100;
    rotation = 0;
    pageCountEl.textContent = pdfDoc.numPages;
    await renderPage(currentPage);
    await populateMetadata();
  } catch (error) {
    console.error(error);
    alert('Gagal membuka PDF. Pastikan URL valid atau file tidak korup.');
  }
}

async function renderPage(pageNum) {
  if (!pdfDoc) return;
  const page = await pdfDoc.getPage(pageNum);
  const viewport = page.getViewport({ scale, rotation });
  const outputScale = window.devicePixelRatio || 1;

  canvas.width = Math.floor(viewport.width * outputScale);
  canvas.height = Math.floor(viewport.height * outputScale);
  canvas.style.width = `${viewport.width}px`;
  canvas.style.height = `${viewport.height}px`;

  const transform = outputScale !== 1 ? [outputScale, 0, 0, outputScale, 0, 0] : null;
  const renderContext = {
    canvasContext: ctx,
    transform,
    viewport,
  };

  await page.render(renderContext).promise;
  pageNumEl.textContent = pageNum;
  zoomControl.title = `${Math.round(scale * 100)}%`;
}

async function populateMetadata() {
  if (!pdfDoc) return;
  const info = await pdfDoc.getMetadata().catch(() => null);
  docInfoList.innerHTML = '';
  const entries = [
    ['Judul', info?.info?.Title],
    ['Pembuat', info?.info?.Author],
    ['Subjek', info?.info?.Subject],
    ['Tanggal pembuatan', info?.info?.CreationDate],
    ['Modifikasi terakhir', info?.info?.ModDate],
  ];

  entries.forEach(([label, value]) => {
    const li = document.createElement('li');
    li.textContent = `${label}: ${value || '—'}`;
    docInfoList.appendChild(li);
  });
}

// contoh default jika ingin mencoba langsung
const sampleUrl =
  'https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf';
loadDocument(sampleUrl);
