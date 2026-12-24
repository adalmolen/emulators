// Fills in the download buttons. Links go to the newest release, so they never need an update.
{
  const packages = [
    ['macOS', 'macos-universal.zip'],
    ['Windows', 'windows-x64.zip'],
    ['Linux x86_64', 'linux-x86_64.tar.gz'],
    ['Linux ARM64', 'linux-arm64.tar.gz'],
  ];
  const agent = navigator.userAgent;
  const phone = /Android|iPhone|iPad/.test(agent) || (/Mac/.test(agent) && navigator.maxTouchPoints > 1);
  const mine = phone ? -1 : /Mac/.test(agent) ? 0 : /Windows/.test(agent) ? 1 : /Linux/.test(agent) ? (/aarch64|arm64/.test(agent) ? 3 : 2) : -1;

  const link = (text, href, name) => {
    const a = document.createElement('a');
    a.textContent = text;
    a.href = href;
    a.className = name;
    return a;
  };

  for (const machine of document.querySelectorAll('.machine')) {
    const { repo, file } = machine.dataset;
    const box = machine.querySelector('.get');
    const latest = `https://github.com/adalmolen/${repo}/releases/latest`;
    const url = i => `${latest}/download/${file}-${packages[i][1]}`;

    box.textContent = '';
    if (mine >= 0) box.append(link(`Download for ${packages[mine][0]}`, url(mine), 'main'));
    packages.forEach(([name], i) => { if (i !== mine) box.append(link(name, url(i), 'other')); });

    const date = document.createElement('p');
    date.className = 'date';
    date.textContent = 'Always the latest version';
    box.append(date);
    fetch(`https://api.github.com/repos/adalmolen/${repo}/releases/latest`)
      .then(r => r.ok ? r.json() : Promise.reject(r.status))
      .then(r => {
        const day = new Date(r.published_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
        date.textContent = `Latest version: ${day}`;
      })
      .catch(() => {}); // the links work without the date
  }
}
