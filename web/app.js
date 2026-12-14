const movedAnchors = document.querySelector('[data-moved-anchors]');
if (movedAnchors && location.hash) {
  const target = JSON.parse(movedAnchors.dataset.movedAnchors)[decodeURIComponent(location.hash.slice(1))];
  if (target) location.replace(target);
}

const sectionMenu = document.querySelector('.section-menu');
if (sectionMenu) {
  const mobile = window.matchMedia('(max-width: 850px)');
  const updateMenu = () => { sectionMenu.open = !mobile.matches; };
  updateMenu();
  mobile.addEventListener('change', updateMenu);
}

document.addEventListener('keydown', event => {
  const target = event.target;
  if (event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey &&
      target instanceof HTMLElement && !target.closest('input, textarea, select, [contenteditable="true"]')) {
    event.preventDefault();
    const input = document.querySelector('input[type="search"]');
    if (input) input.focus();
    else window.location.assign('/search.html');
  }
  if (event.key === 'Escape') {
    const menu = document.querySelector('.mobile-menu[open]');
    if (menu) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  }
});

for (const button of document.querySelectorAll('.copy-code')) {
  if (!navigator.clipboard) continue;
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.parentElement.querySelector('code').textContent);
      button.textContent = 'Copied';
    } catch (error) {
      console.error('Could not copy code:', error);
      button.textContent = 'Copy failed';
    }
    setTimeout(() => { button.textContent = 'Copy'; }, 2500);
  });
}

const results = document.getElementById('search-results');
if (results) {
  const input = document.getElementById('search-query');
  const section = document.getElementById('search-section');
  const archives = document.getElementById('include-archives');
  const status = document.getElementById('search-status');
  const form = input.closest('form');
  const labels = { chapters: 'Chapters', events: 'Events', brand: 'Brand', partners: 'Partners', updates: 'Updates & archive' };
  let searchIndex;
  let request = 0;
  let timer;
  let indexLoading;

  async function loadIndex() {
    if (searchIndex) return searchIndex;
    if (!indexLoading) {
      indexLoading = Promise.all([
        import('/assets/minisearch.js'),
        import('/assets/search-options.js'),
        fetch('/assets/search-index.json').then(response => {
          if (!response.ok) throw new Error(`Search index returned ${response.status}`);
          return response.text();
        }),
      ]).then(([{ default: MiniSearch }, { searchOptions }, json]) => {
        searchIndex = MiniSearch.loadJSON(json, searchOptions);
        return searchIndex;
      }).catch(error => {
        indexLoading = undefined;
        throw error;
      });
    }
    return indexLoading;
  }

  function restoreQuery() {
    const params = new URLSearchParams(window.location.search);
    input.value = params.get('q') ?? '';
    section.value = params.get('section') ?? '';
    archives.checked = params.get('archives') === '1';
  }

  async function search(updateUrl = true) {
    const currentRequest = ++request;
    const query = input.value.trim();
    if (updateUrl) {
      const params = new URLSearchParams();
      if (query) params.set('q', query);
      if (section.value) params.set('section', section.value);
      if (archives.checked) params.set('archives', '1');
      history.replaceState(null, '', '/search.html' + (params.size ? '?' + params : ''));
    }
    results.replaceChildren();
    if (!query) {
      status.textContent = 'Search by task, tool, event, or question.';
      return;
    }
    status.textContent = 'Searching the handbook…';
    try {
      const index = await loadIndex();
      if (currentRequest !== request) return;
      const matches = index.search(query, {
        filter: result => (archives.checked || result.status === 'current') && (!section.value || result.section === section.value),
      });
      const shown = matches.slice(0, 30);
      status.textContent = matches.length
        ? `${matches.length} ${matches.length === 1 ? 'result' : 'results'} for “${query}”${matches.length > 30 ? '. Showing the first 30; add a section filter to narrow your search.' : ''}`
        : `No results for “${query}”. Try a shorter phrase, a tool name, or include the archives.`;
      for (const match of shown) {
        const link = document.createElement('a');
        link.className = 'search-result';
        link.href = match.url;
        const label = document.createElement('span');
        label.className = 'result-label';
        label.textContent = `${labels[match.section]}${match.status === 'current' ? '' : ' · Archive'}${match.needsReview ? ' · Needs confirmation' : ''}`;
        const title = document.createElement('h2');
        title.textContent = match.title;
        const summary = document.createElement('p');
        summary.textContent = match.summary;
        link.append(label, title, summary);
        results.append(link);
      }
    } catch (error) {
      if (currentRequest !== request) return;
      console.error('Handbook search failed:', error);
      status.textContent = 'Search could not load. Retry, or browse using the section navigation.';
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.className = 'button button-ink';
      retry.textContent = 'Retry search';
      retry.addEventListener('click', () => search(false));
      results.append(retry);
    }
  }
  form.addEventListener('submit', event => { event.preventDefault(); clearTimeout(timer); search(); });
  input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => search(), 180); });
  section.addEventListener('change', () => search());
  archives.addEventListener('change', () => search());
  window.addEventListener('popstate', () => { restoreQuery(); search(false); });
  restoreQuery();
  search(false);
}

// Measured from the official chapter logos: Space Grotesk Regular, tracked -0.01em.
const logoLayout = { size: 54.92, x: 96.02, baseline: 87.97, tracking: -0.01, width: 551.65, height: 100.71, margin: 3.27 };
let logoData;
const loadLogoData = () => logoData ||= fetch('/logos/gaic/city-logo-glyphs.json').then(response => {
  if (!response.ok) throw new Error('Glyphs unavailable');
  return response.json();
});
const escapeXml = value => value.replace(/[&<>"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char]);
const fileSlug = (value, separator = '') => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, separator).replace(/^-+|-+$/g, '');
const buildCityLogo = (data, text, name) => {
  const layout = logoLayout;
  const fixed = value => +value.toFixed(2);
  const outline = (path, offset, scale) => path.replace(/([MLQCZ])([^MLQCZ]*)/g, (_, command, numbers) => command + numbers.trim().split(' ').filter(Boolean).map((value, index) => fixed(index % 2 ? layout.baseline + value * scale : offset + value * scale)).join(' '));
  const scale = layout.size / data.unitsPerEm;
  const missing = new Set();
  let pen = 0;
  let previous = '';
  let d = '';
  for (const char of text) {
    const glyph = data.glyphs[char];
    if (!glyph) { missing.add(char); continue; }
    if (previous) pen += data.kerning[previous + char] || 0;
    d += outline(glyph[1], layout.x + pen * scale, scale);
    pen += glyph[0] + layout.tracking * data.unitsPerEm;
    previous = char;
  }
  const width = fixed(Math.max(layout.width, layout.x + pen * scale + layout.margin));
  const label = escapeXml(`Global AI Community ${text}`);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${layout.height}" width="${width}" height="${layout.height}" role="img" aria-label="${label}"><title>${label}</title>${data.variants[name].replace(' d=""', ` d="${d}"`)}</svg>`;
  return { svg, width, height: layout.height, missing };
};
const downloadFile = (href, name) => {
  const link = Object.assign(document.createElement('a'), { href, download: name });
  link.click();
};
const downloadBlob = (blob, name) => {
  const url = URL.createObjectURL(blob);
  downloadFile(url, name);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
const loadImage = src => new Promise((resolve, reject) => {
  const image = new Image();
  image.onload = () => resolve(image);
  image.onerror = reject;
  image.src = src;
});

const cityLogo = document.querySelector('[data-city-logo]');
if (cityLogo) {
  const input = cityLogo.querySelector('input[name="city"]');
  const preview = cityLogo.querySelector('.logo-generator-preview');
  const status = cityLogo.querySelector('.logo-generator-status');
  const buttons = cityLogo.querySelectorAll('button[data-format]');
  let data;
  let current;
  const variant = () => cityLogo.querySelector('input[name="variant"]:checked').value;
  const render = () => {
    const city = input.value.trim().replace(/\s+/g, ' ');
    const name = variant();
    const logo = buildCityLogo(data, city || 'Your city', name);
    current = city && { ...logo, file: `global-ai-community-${fileSlug(city) || 'chapter'}${name === 'color' ? '' : `-${name}`}` };
    preview.innerHTML = logo.svg;
    if (!city) preview.firstElementChild.setAttribute('aria-hidden', 'true');
    preview.classList.toggle('is-placeholder', !city);
    preview.classList.toggle('is-dark', name === 'reversed' || name === 'mono-white');
    buttons.forEach(button => { button.disabled = !city; });
    status.textContent = logo.missing.size ? `Not available in Space Grotesk and left out: ${[...logo.missing].join(' ')}` : '';
  };
  cityLogo.addEventListener('input', () => data && render());
  cityLogo.addEventListener('click', async event => {
    const format = event.target.closest('button[data-format]')?.dataset.format;
    if (!format || !current) return;
    const blob = new Blob([current.svg], { type: 'image/svg+xml' });
    if (format === 'svg') return downloadBlob(blob, `${current.file}.svg`);
    const url = URL.createObjectURL(blob);
    const image = await loadImage(url);
    const canvas = Object.assign(document.createElement('canvas'), { width: 2400, height: Math.round(2400 * current.height / current.width) });
    canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(url);
    canvas.toBlob(png => downloadBlob(png, `${current.file}.png`));
  });
  loadLogoData().then(json => {
    data = json;
    cityLogo.classList.add('is-ready');
    render();
  }).catch(() => { status.textContent = 'The logo generator could not load. Download a logo above or ask support@globalai.community.'; });
}

const eventBanner = document.querySelector('[data-event-banner]');
if (eventBanner) {
  const size = 1080;
  const pad = 84;
  const form = eventBanner.querySelector('form');
  const canvas = eventBanner.querySelector('canvas');
  const status = eventBanner.querySelector('.logo-generator-status');
  const button = eventBanner.querySelector('button[data-download]');
  const context = canvas.getContext('2d');
  const themes = {
    light: { background: '#f5f4ec', text: '#16130e', muted: '#6e6759', accent: '#b8431f', line: '#dcd8cc', logo: 'color' },
    dark: { background: '#16130e', text: '#f5f4ec', muted: '#c9c3b5', accent: '#e8693f', line: '#3a352c', logo: 'reversed' },
  };
  let data;
  let photo;
  let logoCache = {};
  let rendering = 0;
  const value = name => form.elements[name].value.trim().replace(/\s+/g, ' ');
  const wrap = (text, maxWidth) => {
    const lines = [];
    let line = '';
    for (const word of text.split(' ')) {
      const next = line ? `${line} ${word}` : word;
      if (line && context.measureText(next).width > maxWidth) {
        lines.push(line);
        line = word;
      } else line = next;
    }
    if (line) lines.push(line);
    return lines;
  };
  const fitTitle = (text, maxWidth, maxHeight, largest, smallest) => {
    for (let fontSize = largest; fontSize >= smallest; fontSize -= 4) {
      context.font = `600 ${fontSize}px "Space Grotesk"`;
      const lines = wrap(text, maxWidth);
      const lineHeight = fontSize * 1.06;
      if (lines.length * lineHeight <= maxHeight && lines.every(line => context.measureText(line).width <= maxWidth)) return { fontSize, lines, lineHeight };
    }
    context.font = `600 ${smallest}px "Space Grotesk"`;
    const lineHeight = smallest * 1.06;
    return { fontSize: smallest, lines: wrap(text, maxWidth).slice(0, Math.floor(maxHeight / lineHeight)), lineHeight };
  };
  const ellipsize = (text, maxWidth) => {
    if (context.measureText(text).width <= maxWidth) return text;
    while (text && context.measureText(`${text}…`).width > maxWidth) text = text.slice(0, -1);
    return `${text.trimEnd()}…`;
  };
  const logoImage = async (city, name) => {
    const key = `${city}|${name}`;
    if (!logoCache[key]) {
      const logo = buildCityLogo(data, city, name);
      const url = URL.createObjectURL(new Blob([logo.svg], { type: 'image/svg+xml' }));
      logoCache = { [key]: { logo, image: await loadImage(url) } };
      URL.revokeObjectURL(url);
    }
    return logoCache[key];
  };
  const coverPhoto = (x, y, width, height, radius) => {
    const scale = Math.max(width / photo.width, height / photo.height);
    const drawWidth = photo.width * scale;
    const drawHeight = photo.height * scale;
    context.save();
    context.beginPath();
    context.roundRect(x, y, width, height, radius);
    context.clip();
    context.drawImage(photo, x + (width - drawWidth) / 2, y + (height - drawHeight) / 2, drawWidth, drawHeight);
    context.restore();
  };
  const render = async () => {
    const run = ++rendering;
    const theme = themes[form.elements.theme.value];
    const city = value('city');
    const program = value('program');
    const title = value('title') || 'Your event title';
    const when = [value('date'), value('time')].filter(Boolean).join(' · ');
    const venue = value('venue');
    const { logo, image } = await logoImage(city || 'Your city', theme.logo);
    if (run !== rendering) return;
    const contentWidth = size - pad * 2;
    context.fillStyle = theme.background;
    context.fillRect(0, 0, size, size);

    const logoHeight = Math.min(92, contentWidth * logo.height / logo.width);
    context.drawImage(image, pad, pad, logoHeight * logo.width / logo.height, logoHeight);

    const footerTop = size - pad - 112;
    let top = pad + logoHeight + 56;
    if (photo) {
      coverPhoto(pad, top, contentWidth, 330, 28);
      top += 330 + 52;
    } else top += 80;

    context.textBaseline = 'alphabetic';
    if (program) {
      context.font = '600 28px "Instrument Sans"';
      context.letterSpacing = '4px';
      context.fillStyle = theme.accent;
      context.fillText(ellipsize(program.toUpperCase(), contentWidth), pad, top + 26);
      context.letterSpacing = '0px';
      top += 26 + 30;
    }
    const titleSpace = footerTop - 40 - top;
    const { fontSize, lines, lineHeight } = fitTitle(title, contentWidth, titleSpace, photo ? 76 : 112, 44);
    context.font = `600 ${fontSize}px "Space Grotesk"`;
    context.letterSpacing = `${-fontSize * 0.03}px`;
    context.fillStyle = value('title') ? theme.text : theme.muted;
    lines.forEach((line, index) => context.fillText(line, pad, top + fontSize * 0.86 + index * lineHeight));
    context.letterSpacing = '0px';

    context.fillStyle = theme.line;
    context.fillRect(pad, footerTop, contentWidth, 2);
    context.fillStyle = theme.text;
    context.font = '600 36px "Space Grotesk"';
    context.fillText(ellipsize(when || 'Date · Time', contentWidth), pad, footerTop + 58);
    context.fillStyle = theme.muted;
    context.font = '400 30px "Instrument Sans"';
    context.fillText(ellipsize(venue || 'Venue', contentWidth), pad, footerTop + 104);

    const missing = [...logo.missing];
    status.textContent = missing.length ? `Not available in Space Grotesk and left out of the logo: ${missing.join(' ')}` : '';
    button.disabled = !(city && value('title'));
  };
  const update = () => data && render();
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', event => {
    if (event.target.name !== 'photo') update();
  });
  form.elements.photo.addEventListener('change', async () => {
    const file = form.elements.photo.files[0];
    if (!file) { photo = undefined; return update(); }
    const url = URL.createObjectURL(file);
    try {
      photo = await loadImage(url);
    } catch {
      photo = undefined;
      status.textContent = 'That photo could not be read. Try a JPG or PNG.';
    }
    URL.revokeObjectURL(url);
    update();
  });
  eventBanner.querySelector('button[data-clear-photo]').addEventListener('click', () => {
    form.elements.photo.value = '';
    photo = undefined;
    update();
  });
  button.addEventListener('click', () => {
    const name = ['global-ai', fileSlug(value('city'), '-'), fileSlug(value('title'), '-')].filter(Boolean).join('-');
    canvas.toBlob(blob => downloadBlob(blob, `${name}-1x1.png`));
  });
  Promise.all([
    loadLogoData(),
    document.fonts.load('600 40px "Space Grotesk"'),
    document.fonts.load('400 30px "Instrument Sans"'),
    document.fonts.load('600 28px "Instrument Sans"'),
  ]).then(([json]) => {
    data = json;
    eventBanner.classList.add('is-ready');
    render();
  }).catch(() => { status.textContent = 'The banner generator could not load. Ask support@globalai.community for help.'; });
}

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = bytes => {
  let c = 0xffffffff;
  for (const byte of bytes) c = crcTable[(c ^ byte) & 255] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
// Stored (uncompressed) ZIP: PNGs are already compressed.
const zipFiles = files => {
  const encoder = new TextEncoder();
  const parts = [];
  const central = [];
  let offset = 0;
  for (const { name, bytes } of files) {
    const filename = encoder.encode(name);
    const crc = crc32(bytes);
    const local = new DataView(new ArrayBuffer(30));
    [[0, 0x04034b50, 32], [4, 20], [6, 0x0800], [12, 33], [14, crc, 32], [18, bytes.length, 32], [22, bytes.length, 32], [26, filename.length]]
      .forEach(([at, value, bits]) => bits ? local.setUint32(at, value, true) : local.setUint16(at, value, true));
    parts.push(local, filename, bytes);
    const entry = new DataView(new ArrayBuffer(46));
    [[0, 0x02014b50, 32], [4, 20], [6, 20], [8, 0x0800], [14, 33], [16, crc, 32], [20, bytes.length, 32], [24, bytes.length, 32], [28, filename.length], [42, offset, 32]]
      .forEach(([at, value, bits]) => bits ? entry.setUint32(at, value, true) : entry.setUint16(at, value, true));
    central.push(entry, filename);
    offset += 30 + filename.length + bytes.length;
  }
  const size = central.reduce((total, part) => total + part.byteLength, 0);
  const end = new DataView(new ArrayBuffer(22));
  [[0, 0x06054b50, 32], [8, files.length], [10, files.length], [12, size, 32], [16, offset, 32]]
    .forEach(([at, value, bits]) => bits ? end.setUint32(at, value, true) : end.setUint16(at, value, true));
  return new Blob([...parts, ...central, end], { type: 'application/zip' });
};

const igniteBanner = document.querySelector('[data-ignite-banner]');
if (igniteBanner) {
  const form = igniteBanner.querySelector('form');
  const preview = igniteBanner.querySelector('canvas');
  const status = igniteBanner.querySelector('.logo-generator-status');
  const downloadOne = igniteBanner.querySelector('button[data-download]');
  const downloadAll = igniteBanner.querySelector('button[data-download-all]');
  const base = '/media/ignite-localhost/banner-generator/';
  const navy = '10, 13, 52';
  const templates = {
    event: { required: ['city', 'date', 'venue'] },
    announcement: { required: ['city', 'date', 'venue'] },
    host: { required: ['city', 'date', 'photo'], photo: 'Host photo' },
    speaker: { required: ['city', 'date', 'speaker', 'session', 'photo'], photo: 'Speaker photo' },
    thanks: { required: ['city', 'date'], photo: 'Event photo <small>(optional)</small>' },
  };
  const accents = {
    pink: { band: '#c03bc4', line: '#a124d3', strip: ['#c03bc4', '#0078d4'] },
    blue: { band: '#0078d4', line: '#2f7fd8', strip: ['#0070c0', '#48c5b1'] },
  };
  const buttonText = '#0078d4';
  const freeText = 'All Microsoft Ignite //localhost events are free';
  let images;
  let photo = null;
  const template = () => form.elements.template.value;
  const required = () => templates[template()].required;
  const value = name => form.elements[name].value.trim().replace(/\s+/g, ' ');
  const filled = name => name === 'photo' ? Boolean(photo) : Boolean(value(name));
  const formats = () => [...form.querySelectorAll('input[name="format"]')].map(input => ({
    id: input.value, width: +input.dataset.width, height: +input.dataset.height, input,
  }));
  const selected = () => formats().find(format => format.input.checked);
  const clockTime = time => {
    const [, hours, minutes] = time.match(/^(\d{1,2}):(\d{2})/) || [];
    if (!hours) return time;
    if (form.elements.clock.value !== '12') return `${hours.padStart(2, '0')}:${minutes}`;
    return `${+hours % 12 || 12}:${minutes} ${+hours < 12 ? 'AM' : 'PM'}`;
  };
  const twelveHour = ['h11', 'h12'].includes(new Intl.DateTimeFormat(undefined, { hour: 'numeric' }).resolvedOptions().hourCycle);
  if (twelveHour) form.querySelector('input[name="clock"][value="12"]').checked = true;
  const reversed = image => {
    // The official logo has a gray wordmark; draw it white on the dark artwork, as in Microsoft's reversed logo.
    const canvas = document.createElement('canvas');
    canvas.width = image.naturalWidth || image.width;
    canvas.height = image.naturalHeight || image.height;
    const context = canvas.getContext('2d');
    context.drawImage(image, 0, 0);
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
    const { data } = pixels;
    for (let i = 0; i < data.length; i += 4) {
      const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
      if (Math.max(r, g, b) - Math.min(r, g, b) < 24) data[i] = data[i + 1] = data[i + 2] = 255;
    }
    context.putImageData(pixels, 0, 0);
    return canvas;
  };
  const grayscale = image => {
    const scale = Math.min(1, 1400 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(image.naturalWidth * scale);
    canvas.height = Math.round(image.naturalHeight * scale);
    const context = canvas.getContext('2d');
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
    const { data } = pixels;
    for (let i = 0; i < data.length; i += 4) {
      data[i] = data[i + 1] = data[i + 2] = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
    }
    context.putImageData(pixels, 0, 0);
    return canvas;
  };
  const fields = () => {
    const entry = name => value(name) ? { text: value(name) } : required().includes(name) ? { text: form.elements[name].placeholder, ghost: true } : null;
    const date = entry('date');
    const time = [clockTime(value('time')), value('time') && value('timezone')].filter(Boolean).join(' ');
    const city = entry('city');
    const country = entry('country');
    return {
      template: template(),
      accent: accents[form.elements.accent.value] || accents.pink,
      city,
      country,
      place: country ? { text: `${city.text}, ${country.text}`, ghost: city.ghost } : city,
      date,
      when: date && { ...date, text: time ? `${date.text} · ${time}` : date.text, parts: time ? [date.text, time] : null },
      venue: entry('venue'),
      speaker: entry('speaker'),
      session: entry('session'),
      hosted: form.elements.hosted.checked,
    };
  };
  const cover = (context, image, width, height, focusX, offsetY) => {
    const scale = Math.max(width / image.width, height / image.height);
    const drawWidth = image.width * scale;
    const drawHeight = image.height * scale;
    const y = offsetY === undefined ? (height - drawHeight) / 2 : -Math.min(drawHeight - height, drawHeight * offsetY);
    context.drawImage(image, (width - drawWidth) * focusX, y, drawWidth, drawHeight);
  };
  const ellipsize = (context, text, maxWidth) => {
    if (context.measureText(text).width <= maxWidth) return text;
    while (text && context.measureText(`${text}…`).width > maxWidth) text = text.slice(0, -1);
    return `${text.trimEnd()}…`;
  };
  const wrap = (context, text, maxWidth, maxRows) => {
    const rows = [];
    let words = text.split(' ');
    while (words.length && rows.length < maxRows - 1) {
      let count = words.length;
      while (count > 1 && context.measureText(words.slice(0, count).join(' ')).width > maxWidth) count -= 1;
      if (count === words.length) break;
      rows.push(words.slice(0, count).join(' '));
      words = words.slice(count);
    }
    if (words.length) rows.push(ellipsize(context, words.join(' '), maxWidth));
    return rows.map(row => ellipsize(context, row, maxWidth));
  };
  const setFont = (context, item) => {
    context.font = `${item.weight || 400} ${item.size}px "Instrument Sans"`;
    context.letterSpacing = `${item.size * (item.spacing || 0)}px`;
  };
  // Items are text lines, buttons or images, stacked top to bottom.
  const measure = (context, items, width) => items.reduce((total, item) => {
    if (item.image) return total + item.gap + item.height;
    setFont(context, item);
    if (item.button) {
      item.rows = [ellipsize(context, item.text, width - item.size * 1.6)];
      return total + item.gap + item.size * 2.2;
    }
    const split = item.parts && context.measureText(item.text).width > width;
    item.rows = item.lines ? item.lines.map(row => ellipsize(context, row, width))
      : split ? item.parts.map(part => ellipsize(context, part, width))
        : wrap(context, item.text, width, item.maxRows || 1);
    return total + item.gap + item.size * (1 + (item.rows.length - 1) * 1.3);
  }, 0);
  const fit = (context, items, width, available) => {
    let height = measure(context, items, width);
    if (height > available && items.some(item => item.optional)) {
      items = items.filter(item => !item.optional);
      height = measure(context, items, width);
    }
    for (let attempt = 0; attempt < 3 && height > available; attempt += 1) {
      const scale = Math.max(0.5, available / height);
      for (const item of items) {
        item.gap *= scale;
        if (item.image) item.height *= scale;
        else item.size *= scale;
      }
      height = measure(context, items, width);
    }
    return { items, height };
  };
  const paint = (context, items, x, y, width, align = 'left') => {
    const centered = align === 'center';
    const anchor = centered ? x + width / 2 : x;
    context.fillStyle = '#fff';
    for (const item of items) {
      y += item.gap;
      if (item.image) {
        const imageWidth = item.height * item.image.width / item.image.height;
        context.drawImage(item.image, centered ? anchor - imageWidth / 2 : x, y, imageWidth, item.height);
        y += item.height;
        continue;
      }
      setFont(context, item);
      if (item.button) {
        const buttonWidth = context.measureText(item.rows[0]).width + item.size * 1.6;
        const buttonHeight = item.size * 2.2;
        const left = centered ? anchor - buttonWidth / 2 : x;
        context.beginPath();
        context.roundRect(left, y, buttonWidth, buttonHeight, item.size * 0.3);
        context.fill();
        context.fillStyle = buttonText;
        context.textAlign = 'left';
        context.fillText(item.rows[0], left + item.size * 0.8, y + buttonHeight / 2 + item.size * 0.36);
        context.fillStyle = '#fff';
        y += buttonHeight;
        continue;
      }
      context.textAlign = centered ? 'center' : 'left';
      context.globalAlpha = item.ghost ? 0.35 : item.alpha ?? 1;
      item.rows.forEach((row, index) => {
        y += index ? item.size * 1.3 : item.size;
        context.fillText(row, anchor, y - item.size * 0.2);
      });
      context.globalAlpha = 1;
    }
    context.textAlign = 'left';
    context.letterSpacing = '0px';
    return y;
  };
  const line = (entry, size, options = {}) => entry && { ...entry, size, weight: 400, alpha: 1, gap: 0, spacing: 0, ...options };
  // Crop transparent padding so logos line up with the text edge.
  const trim = (image, minWidth = 0) => {
    const scale = Math.max(1, minWidth / image.width);
    const source = document.createElement('canvas');
    source.width = Math.round(image.width * scale);
    source.height = Math.round(image.height * scale);
    const context = source.getContext('2d', { willReadFrequently: true });
    context.drawImage(image, 0, 0, source.width, source.height);
    const { data } = context.getImageData(0, 0, source.width, source.height);
    let left = source.width, right = -1, top = source.height, bottom = -1;
    for (let y = 0; y < source.height; y += 1) {
      for (let x = 0; x < source.width; x += 1) {
        if (data[(y * source.width + x) * 4 + 3] > 8) {
          if (x < left) left = x;
          if (x > right) right = x;
          if (y < top) top = y;
          if (y > bottom) bottom = y;
        }
      }
    }
    if (right < 0) return source;
    const trimmed = document.createElement('canvas');
    trimmed.width = right - left + 1;
    trimmed.height = bottom - top + 1;
    trimmed.getContext('2d').drawImage(source, left, top, trimmed.width, trimmed.height, 0, 0, trimmed.width, trimmed.height);
    return trimmed;
  };
  const footerLogo = (data, height, gap) => data.hosted
    ? { image: images.gaic, height: height * 1.25, gap }
    : { image: images.microsoft, height: height * 0.95, gap };
  const drawArtwork = (context, width, height, data) => {
    const tall = width / height < 1.4;
    const heavy = data.template !== 'event';
    let box;
    if (tall) {
      const ratio = height / width;
      cover(context, images.portrait, width, height, 0.5, Math.max(0, 0.14 * (16 / 9 - ratio) / (16 / 9 - 1)));
      const top = height * (ratio > 1.6 ? (heavy ? 0.4 : 0.5) : (heavy ? 0.3 : 0.46));
      const scrim = context.createLinearGradient(0, top - height * 0.14, 0, height);
      scrim.addColorStop(0, `rgba(${navy}, 0)`);
      scrim.addColorStop(0.35, `rgba(${navy}, .82)`);
      scrim.addColorStop(1, `rgba(${navy}, .94)`);
      context.fillStyle = scrim;
      context.fillRect(0, 0, width, height);
      const margin = width * 0.075;
      // Keep stories clear of the platform's top and bottom overlays.
      box = { x: margin, y: top, w: width - margin * 2, h: height - top - (ratio > 1.6 ? height * 0.14 : margin) };
    } else {
      cover(context, images.landscape, width, height, 1);
      const scrim = context.createLinearGradient(0, 0, width * 0.62, 0);
      scrim.addColorStop(0, `rgba(${navy}, .55)`);
      scrim.addColorStop(1, `rgba(${navy}, 0)`);
      context.fillStyle = scrim;
      context.fillRect(0, 0, width, height);
      const margin = Math.min(height * 0.1, width * 0.055);
      box = { x: margin * (width / height > 3 ? 1.4 : 1.2), y: margin, w: width * 0.5 - margin, h: height - margin * 2 };
    }

    const size = Math.min(box.w * 0.19, box.h / 4.4);
    const logoHeight = size * 0.36;
    const hostHeight = size * 0.3;
    const lockup = { image: images.logo, height: logoHeight * 0.6, gap: 0 };
    context.textBaseline = 'alphabetic';
    if (data.template !== 'announcement') paint(context, [lockup], box.x, box.y, box.w);
    const hostTop = box.y + box.h - hostHeight;
    paint(context, [footerLogo(data, hostHeight, 0)], box.x, hostTop + hostHeight - (data.hosted ? hostHeight * 1.25 : hostHeight * 0.95), box.w);

    let items;
    if (data.template === 'announcement') {
      items = [
        { ...lockup, height: size * 0.37 },
        line({ ...data.city, text: `is coming to ${data.city.text}!` }, size * 0.42, { gap: size * 0.2, maxRows: 2 }),
        line({ lines: ['Big ideas.', 'Practical learning.', 'Local connections.'] }, size * 0.48, { gap: size * 0.34, optional: true }),
        line({ text: 'Register now' }, size * 0.25, { weight: 600, gap: size * 0.4, button: true }),
        line({ text: freeText }, size * 0.16, { alpha: 0.85, gap: size * 0.2, maxRows: 2 }),
        line(data.when, size * 0.27, { weight: 600, gap: size * 0.4 }),
        line(data.venue, size * 0.25, { alpha: 0.8, gap: size * 0.12, maxRows: 2 }),
      ];
    } else if (data.template === 'thanks') {
      items = [
        line({ ...data.city, text: `Thank you for learning with us, ${data.city.text}!` }, size * 0.5, { maxRows: 3 }),
        line({ text: 'Ideas shared. Skills explored. Connections made.' }, size * 0.28, { alpha: 0.85, gap: size * 0.28, maxRows: 2, optional: true }),
        line({ text: 'Keep the conversation going' }, size * 0.25, { weight: 600, gap: size * 0.4, button: true }),
        line(data.date, size * 0.27, { weight: 600, gap: size * 0.4 }),
        line(data.place, size * 0.25, { alpha: 0.8, gap: size * 0.12 }),
      ];
    } else {
      let citySize = size;
      context.font = `400 ${citySize}px "Instrument Sans"`;
      context.letterSpacing = `${-citySize * 0.02}px`;
      const cityWidth = context.measureText(data.city.text).width;
      if (cityWidth > box.w) citySize = Math.max(size * 0.45, citySize * box.w * 0.97 / cityWidth);
      items = [
        line(data.city, citySize, { spacing: -0.02 }),
        line(data.country, size * 0.42, { alpha: 0.75, gap: size * 0.14 }),
        line(data.when, size * 0.3, { weight: 600, gap: size * 0.42 }),
        line(data.venue, size * 0.27, { alpha: 0.8, gap: size * 0.14, maxRows: 2 }),
      ];
    }
    items = items.filter(Boolean);
    const areaTop = data.template === 'announcement' ? box.y : box.y + logoHeight + size * 0.4;
    const areaBottom = hostTop - size * 0.4;
    const block = fit(context, items, box.w, areaBottom - areaTop);
    paint(context, block.items, box.x, areaTop + Math.max(0, (areaBottom - areaTop - block.height) / 2), box.w);
  };
  const lineArt = (context, width, height, accent) => {
    const background = context.createLinearGradient(0, 0, width * 0.4, height);
    background.addColorStop(0, '#10165a');
    background.addColorStop(1, '#070a2c');
    context.fillStyle = background;
    context.fillRect(0, 0, width, height);
    const unit = Math.min(width, height);
    context.save();
    context.strokeStyle = accent.line;
    context.lineWidth = Math.max(1.5, unit * 0.0035);
    context.globalAlpha = 0.55;
    context.beginPath();
    for (const x of [0.07, 0.21, 0.82, 0.94]) {
      context.moveTo(width * x, 0);
      context.lineTo(width * x, height);
    }
    for (const y of [0.4, 0.52, 0.69, 0.86]) {
      context.moveTo(0, height * y);
      context.lineTo(width, height * y);
    }
    context.stroke();
    context.beginPath();
    context.roundRect(width * 0.21, height * 0.52, width * 0.61, height * 0.34, unit * 0.09);
    context.moveTo(-unit * 0.1, height * 0.86);
    context.quadraticCurveTo(width * 0.04, height * 0.62, width * 0.21, height * 0.52);
    context.stroke();
    context.restore();
    const fade = context.createLinearGradient(0, height * 0.3, width * 0.6, height);
    fade.addColorStop(0, 'rgba(7, 10, 44, 0)');
    fade.addColorStop(1, 'rgba(7, 10, 44, .82)');
    context.fillStyle = fade;
    context.fillRect(0, 0, width, height);
  };
  const portrait = (context, x, y, diameter, accent) => {
    const radius = diameter / 2;
    const ring = diameter * 0.034;
    context.fillStyle = accent.band;
    context.beginPath();
    context.arc(x + radius, y + radius, radius + ring, 0, Math.PI * 2);
    context.fill();
    context.save();
    context.beginPath();
    context.arc(x + radius, y + radius, radius, 0, Math.PI * 2);
    context.clip();
    if (photo) {
      const scale = Math.max(diameter / photo.width, diameter / photo.height);
      const drawWidth = photo.width * scale;
      const drawHeight = photo.height * scale;
      // Bias the crop upward so faces stay in the circle.
      context.drawImage(photo, x + (diameter - drawWidth) / 2, y + (diameter - drawHeight) * 0.3, drawWidth, drawHeight);
    } else {
      context.fillStyle = '#2b3170';
      context.fillRect(x, y, diameter, diameter);
      context.fillStyle = 'rgba(255, 255, 255, .5)';
      context.font = `400 ${diameter * 0.075}px "Instrument Sans"`;
      context.textAlign = 'center';
      context.fillText('Add a photo', x + radius, y + radius + diameter * 0.025);
      context.textAlign = 'left';
    }
    context.restore();
  };
  const drawPhotoBanner = (context, width, height, data) => {
    const { accent } = data;
    const wide = width / height >= 1.4;
    const ratio = height / width;
    lineArt(context, width, height, accent);
    const stripHeight = height * (wide ? 0.045 : 0.05);
    const strip = context.createLinearGradient(0, 0, width, 0);
    strip.addColorStop(0, accent.strip[0]);
    strip.addColorStop(1, accent.strip[1]);
    context.fillStyle = strip;
    context.fillRect(0, height - stripHeight, width, stripHeight);
    const banner = width / height > 2.5;
    const unit = banner ? height / 480 : wide ? Math.min(height / 675, width / 1200) : Math.min(width, height * 0.8) / 720;
    const headline = {
      host: () => [
        { image: images.logo, height: 35 * unit, gap: 0 },
        line({ ...data.city, text: `is coming to ${data.city.text}!` }, 34 * unit, { gap: 16 * unit, maxRows: 2 }),
      ],
      speaker: () => [
        line({ ...data.speaker, text: `Meet ${data.speaker.text}` }, 34 * unit, { maxRows: 2 }),
        line({ text: 'Explore the latest from Ignite together.' }, 26 * unit, { gap: 10 * unit, maxRows: 2 }),
      ],
      thanks: () => [line({ ...data.city, text: `Thank you for learning with us, ${data.city.text}!` }, 36 * unit, { maxRows: 3 })],
    }[data.template]();
    const register = data.template === 'thanks' ? 'Keep the conversation going' : 'Register now';
    const details = {
      host: () => [line(data.when, 27 * unit), line(data.place, 27 * unit, { gap: 6 * unit })],
      speaker: () => [
        line(data.session, 28 * unit, { weight: 600, maxRows: 2 }),
        line(data.when, 25 * unit, { gap: 10 * unit }),
        line(data.place, 25 * unit, { gap: 6 * unit }),
      ],
      thanks: () => [line(data.date, 27 * unit), line(data.place, 27 * unit, { gap: 6 * unit })],
    }[data.template]().filter(Boolean);
    const lower = [
      ...details,
      line({ text: register }, 25 * unit, { weight: 600, gap: 30 * unit, button: true }),
      data.template === 'thanks' ? null : line({ text: freeText }, 15 * unit, { alpha: 0.9, gap: 14 * unit, maxRows: 2 }),
      footerLogo(data, 26 * unit, 28 * unit),
    ].filter(Boolean);
    context.textBaseline = 'alphabetic';
    if (banner) {
      // Very wide covers: band on the left, photo on its edge, details beside it.
      const margin = height * 0.09;
      const bottom = height - stripHeight;
      const diameter = bottom * 0.66;
      const bandWidth = width * 0.34;
      context.fillStyle = accent.band;
      context.fillRect(0, 0, bandWidth, bottom);
      const headWidth = bandWidth - diameter / 2 - margin * 1.6;
      const head = fit(context, headline, headWidth, bottom - margin * 2);
      paint(context, head.items, margin * 1.2, (bottom - head.height) / 2, headWidth);
      portrait(context, bandWidth - diameter / 2, (bottom - diameter) / 2, diameter, accent);
      const columnX = bandWidth + diameter / 2 + margin * 1.2;
      const columnWidth = width - columnX - margin * 1.2;
      const body = fit(context, lower, columnWidth, bottom - margin * 1.4);
      paint(context, body.items, columnX, (bottom - body.height) / 2, columnWidth);
      return;
    }
    if (wide) {
      const margin = Math.min(height * 0.09, width * 0.05);
      let diameter = Math.min(height * 0.56, width * 0.3);
      const columnX = margin * 1.3 + diameter + margin * 1.2;
      const columnWidth = width - columnX - margin * 1.3;
      const head = fit(context, headline, columnWidth, height * 0.3);
      const band = Math.max(height * 0.28, head.height + margin * 1.4);
      context.fillStyle = accent.band;
      context.fillRect(0, 0, width, band);
      paint(context, head.items, columnX, (band - head.height) / 2, columnWidth);
      const bottom = height - stripHeight - margin * 0.6;
      diameter = Math.min(diameter, (bottom - band) / 0.75);
      portrait(context, margin * 1.3 + (columnX - margin * 2.5 - diameter) / 2, band - diameter * 0.25, diameter, accent);
      const body = fit(context, lower, columnWidth, bottom - band - margin * 0.5);
      paint(context, body.items, columnX, band + margin * 0.25 + Math.max(0, (bottom - band - margin * 0.5 - body.height) / 2), columnWidth);
      return;
    }
    const safeTop = ratio > 1.6 ? height * 0.1 : 0;
    const safeBottom = ratio > 1.6 ? height * 0.14 : stripHeight;
    const margin = width * 0.075;
    const head = fit(context, headline, width - margin * 2, height * 0.22);
    let diameter = Math.min(width * 0.52, height * 0.34);
    const headTop = safeTop + 64 * unit;
    let band = headTop + head.height + 30 * unit + diameter * 0.21;
    const body = fit(context, lower, width - margin * 2, height * 0.42);
    const spare = height - safeBottom - 24 * unit - (band + diameter * 0.79 + 24 * unit + body.height);
    if (spare < 0) {
      const shrink = Math.min(-spare, diameter - width * 0.3);
      diameter -= shrink;
      band -= shrink * 0.21;
    }
    context.fillStyle = accent.band;
    context.fillRect(0, 0, width, band);
    paint(context, head.items, margin, headTop, width - margin * 2, 'center');
    const circleTop = band - diameter * 0.21;
    portrait(context, (width - diameter) / 2, circleTop, diameter, accent);
    const lowerTop = circleTop + diameter + 24 * unit;
    const lowerBottom = height - safeBottom - 24 * unit;
    paint(context, body.items, margin, lowerTop + Math.max(0, (lowerBottom - lowerTop - body.height) / 2), width - margin * 2, 'center');
  };
  const draw = (canvas, { width, height }, data) => {
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    const usesPhoto = data.template === 'host' || data.template === 'speaker' || (data.template === 'thanks' && photo);
    if (usesPhoto) drawPhotoBanner(context, width, height, data);
    else drawArtwork(context, width, height, data);
    context.globalAlpha = 1;
    context.letterSpacing = '0px';
  };
  const labels = { city: 'city', date: 'date', venue: 'venue', speaker: 'speaker name', session: 'session title', photo: 'photo' };
  const missing = () => required().filter(name => !filled(name));
  const ready = () => !missing().length;
  const sync = () => {
    const current = template();
    for (const element of form.querySelectorAll('[data-templates]')) element.hidden = !element.dataset.templates.split(' ').includes(current);
    const photoLabel = form.querySelector('[data-photo-label]');
    if (templates[current].photo) photoLabel.innerHTML = templates[current].photo;
  };
  const fileName = format => ['ignite-localhost', fileSlug(value('city'), '-'), template() === 'event' ? '' : template(), template() === 'speaker' ? fileSlug(value('speaker'), '-') : '', format.id, `${format.width}x${format.height}`].filter(Boolean).join('-');
  const render = () => {
    sync();
    if (!images) return;
    const format = selected();
    draw(preview, format, fields());
    preview.setAttribute('aria-label', `Ignite //localhost banner preview, ${format.width} by ${format.height} pixels`);
    downloadOne.textContent = `Download PNG (${format.width} × ${format.height})`;
    downloadOne.disabled = downloadAll.disabled = !ready();
    const list = missing().map(name => labels[name]);
    status.textContent = list.length ? `Add the ${list.length > 1 ? `${list.slice(0, -1).join(', ')} and ${list.at(-1)}` : list[0]} to download.` : '';
  };
  form.elements.photo.addEventListener('change', async () => {
    const [file] = form.elements.photo.files;
    photo = null;
    if (file) {
      const url = URL.createObjectURL(file);
      try {
        photo = grayscale(await loadImage(url));
      } catch {
        status.textContent = 'That photo could not be read. Try a JPG or PNG.';
      } finally {
        URL.revokeObjectURL(url);
      }
    }
    render();
  });
  const toBlob = canvas => new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', render);
  form.addEventListener('change', render);
  downloadOne.addEventListener('click', () => {
    if (!ready()) return;
    const format = selected();
    preview.toBlob(blob => downloadBlob(blob, `${fileName(format)}.png`));
  });
  downloadAll.addEventListener('click', async () => {
    if (!ready()) return;
    downloadAll.disabled = true;
    status.textContent = 'Preparing your banners…';
    const canvas = document.createElement('canvas');
    const files = [];
    for (const format of formats()) {
      draw(canvas, format, fields());
      files.push({ name: `${fileName(format)}.png`, bytes: new Uint8Array(await (await toBlob(canvas)).arrayBuffer()) });
    }
    downloadBlob(zipFiles(files), `${['ignite-localhost', fileSlug(value('city'), '-'), template() === 'event' ? '' : template(), 'banners'].filter(Boolean).join('-')}.zip`);
    render();
  });
  Promise.all([
    loadImage(`${base}background-landscape.jpg`),
    loadImage(`${base}background-portrait.jpg`),
    loadImage(`${base}ignite-localhost-logo-white.png`),
    loadImage('/logos/gaic/global-ai-community-reversed.svg'),
    loadImage(`${base}microsoft-logo.png`),
    document.fonts.load('400 40px "Instrument Sans"'),
    document.fonts.load('600 40px "Instrument Sans"'),
  ]).then(([landscape, portrait, logo, gaic, microsoft]) => {
    images = { landscape, portrait, logo: trim(logo), gaic: trim(gaic, 1600), microsoft: trim(reversed(microsoft)) };
    igniteBanner.classList.add('is-ready');
    render();
  }).catch(() => { status.textContent = 'The banner generator could not load. Ask support@globalai.community for help.'; });
}
