function filterCli() {
  const query = document.getElementById('cli-search').value.toLowerCase();
  const rows  = document.querySelectorAll('#cli-table tbody tr');
  let visible = 0;

  rows.forEach(row => {
    const match = row.textContent.toLowerCase().includes(query);
    row.style.display = match ? '' : 'none';
    if (match) visible++;
  });

  const count = document.getElementById('cli-count');
  count.textContent = `${visible} command${visible !== 1 ? 's' : ''}`;
}
