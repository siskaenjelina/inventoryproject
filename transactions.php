<?php
require_once 'config.php';
check_login();

$msg = '';

// Proses Tambah Transaksi
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $sparepart_id = (int)($_POST['sparepart_id'] ?? 0);
    $quantity     = (int)($_POST['quantity'] ?? 0);
    $selling_price = (float)($_POST['selling_price'] ?? 0);
    $trx_date     = $_POST['transaction_date'] ?? date('Y-m-d');

    if ($sparepart_id > 0 && $quantity > 0 && $selling_price > 0) {
        // Cek stok cukup
        $row = $conn->query("SELECT stok FROM spareparts WHERE id=$sparepart_id")->fetch_assoc();
        if ($row && $row['stok'] >= $quantity) {
            $stmt = $conn->prepare("INSERT INTO transactions_out (sparepart_id, quantity, selling_price, transaction_date) VALUES (?,?,?,?)");
            $stmt->bind_param('iids', $sparepart_id, $quantity, $selling_price, $trx_date);
            $stmt->execute();
            // Kurangi stok
            $conn->query("UPDATE spareparts SET stok = stok - $quantity WHERE id=$sparepart_id");
            $msg = 'success:Transaksi penjualan berhasil dicatat!';
        } else {
            $msg = 'danger:Stok tidak mencukupi!';
        }
    } else {
        $msg = 'danger:Harap isi semua field yang diperlukan!';
    }
}

list($msg_type, $msg_text) = $msg ? explode(':', $msg, 2) : ['', ''];

// Daftar sparepart untuk dropdown
$spareparts_list = $conn->query("SELECT id, merk_tipe_motor, spek, harga_jual, stok FROM spareparts ORDER BY merk_tipe_motor ASC");

// Daftar transaksi
$filter_date = $_GET['date'] ?? '';
$sql_t = "SELECT t.*, s.merk_tipe_motor, s.spek FROM transactions_out t JOIN spareparts s ON t.sparepart_id=s.id";
if ($filter_date) {
    $fd = $conn->real_escape_string($filter_date);
    $sql_t .= " WHERE t.transaction_date='$fd'";
}
$sql_t .= " ORDER BY t.created_at DESC";
$transactions = $conn->query($sql_t);

// Stats
$today_count   = $conn->query("SELECT COUNT(id) as t FROM transactions_out WHERE DATE(transaction_date)=CURDATE()")->fetch_assoc()['t'];
$today_revenue = $conn->query("SELECT COALESCE(SUM(selling_price*quantity),0) as t FROM transactions_out WHERE DATE(transaction_date)=CURDATE()")->fetch_assoc()['t'];
$month_revenue = $conn->query("SELECT COALESCE(SUM(selling_price*quantity),0) as t FROM transactions_out WHERE MONTH(transaction_date)=MONTH(NOW()) AND YEAR(transaction_date)=YEAR(NOW())")->fetch_assoc()['t'];
$total_trx     = $conn->query("SELECT COUNT(id) as t FROM transactions_out")->fetch_assoc()['t'];
?>
<!DOCTYPE html>
<html lang="id" data-theme="light">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Transaksi Penjualan – Siska Maju Motor</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/dashboard.css?v=<?= time(); ?>">
</head>
<body>
<?php require_once 'includes/sidebar.php'; ?>
<div class="main-wrapper">
    <header class="top-header">
        <div class="header-left">
            <button class="hamburger-btn" id="hamburgerBtn"><span class="hb-line"></span><span class="hb-line"></span><span class="hb-line"></span></button>
            <div>
                <div class="page-title">Transaksi Penjualan</div>
                <div class="breadcrumb">Manajemen / <span>Transaksi</span></div>
            </div>
        </div>
        <div class="header-right">
            <button id="theme-toggle" class="theme-toggle-dash">
                <svg class="sun-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
                <svg class="moon-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            </button>
            <div class="user-chip">
                <div class="avatar"><?= strtoupper(substr($_SESSION['username'],0,1)) ?></div>
                <span class="user-name"><?= htmlspecialchars($_SESSION['username']) ?></span>
            </div>
        </div>
    </header>

    <div class="content-area">
        <?php if ($msg_text): ?>
        <div class="alert alert-<?= $msg_type ?>" data-auto-dismiss>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
            <?= htmlspecialchars($msg_text) ?>
        </div>
        <?php endif; ?>

        <!-- Stats -->
        <div class="summary-grid" style="grid-template-columns:repeat(auto-fit,minmax(180px,1fr));margin-bottom:1.25rem">
            <div class="summary-card"><div class="card-info"><h3>Transaksi Hari Ini</h3><p data-count="<?= $today_count ?>">0</p></div><div class="card-icon icon-silver"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg></div></div>
            <div class="summary-card"><div class="card-info"><h3>Pendapatan Hari Ini</h3><p style="font-size:1.2rem">Rp <?= number_format($today_revenue,0,'.','.') ?></p></div><div class="card-icon icon-green"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div></div>
            <div class="summary-card"><div class="card-info"><h3>Pendapatan Bulan Ini</h3><p style="font-size:1.2rem">Rp <?= number_format($month_revenue,0,'.','.') ?></p></div><div class="card-icon icon-bronze"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></div></div>
            <div class="summary-card"><div class="card-info"><h3>Total Transaksi</h3><p data-count="<?= $total_trx ?>">0</p></div><div class="card-icon icon-orange"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></div></div>
        </div>

        <div class="content-card">
            <div class="card-header">
                <h2><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>Riwayat Transaksi</h2>
                <div style="display:flex;gap:.6rem;flex-wrap:wrap;align-items:center; width: 100%;">
                    <form method="GET" style="display:flex;gap:.5rem;align-items:center; flex: 1; min-width: 200px;">
                        <label for="filter_date" style="font-size:0.85rem;font-weight:600;color:var(--text-muted);white-space:nowrap;">Filter Tanggal:</label>
                        <input type="date" id="filter_date" name="date" class="form-control" style="flex:1" value="<?= htmlspecialchars($filter_date) ?>" onchange="this.form.submit()">
                        <?php if($filter_date): ?><a href="transactions.php" class="btn btn-outline btn-sm">Reset</a><?php endif; ?>
                    </form>
                    <a href="reports.php" class="btn btn-outline btn-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>
                        Lihat Laporan
                    </a>
                    <button class="btn btn-primary" onclick="openModal('modalAdd')">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                        Catat Transaksi
                    </button>
                </div>
            </div>
            <div class="table-wrap">
            <table>
                <thead>
                    <tr><th>ID</th><th>Tanggal</th><th>Sparepart</th><th>Qty</th><th>Harga Satuan</th><th>Total</th></tr>
                </thead>
                <tbody>
                <?php if ($transactions && $transactions->num_rows > 0): $no=1; while($row=$transactions->fetch_assoc()): ?>
                <tr>
                    <td data-label="ID"><?= $no++ ?></td>
                    <td data-label="Tanggal"><?= date('d M Y', strtotime($row['transaction_date'])) ?></td>
                    <td data-label="Sparepart"><strong><?= htmlspecialchars($row['merk_tipe_motor']) ?></strong><br><small style="color:var(--text-muted)"><?= htmlspecialchars($row['spek']) ?></small></td>
                    <td data-label="Qty"><span class="badge badge-info"><?= $row['quantity'] ?></span></td>
                    <td data-label="Harga Satuan">Rp <?= number_format($row['selling_price'],0,'.','.') ?></td>
                    <td data-label="Total"><strong>Rp <?= number_format($row['selling_price']*$row['quantity'],0,'.','.') ?></strong></td>
                </tr>
                <?php endwhile; else: ?>
                <tr><td colspan="6"><div class="empty-state"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg><p>Belum ada transaksi<?= $filter_date ? ' pada tanggal ini' : '' ?>.</p></div></td></tr>
                <?php endif; ?>
                </tbody>
            </table>
            </div>
        </div>
    </div>
</div>
<!-- Modal Catat Transaksi -->
<div class="modal-backdrop" id="modalAdd">
<div class="modal modal-lg">
    <div class="modal-header">
        <h3>Catat Transaksi Penjualan</h3>
        <button class="modal-close" onclick="closeModal('modalAdd')">&times;</button>
    </div>
    <form method="POST">
        <input type="hidden" name="action" value="add_trx">
        <input type="hidden" name="sparepart_id" id="sp_id_hidden" value="">
        <div class="form-grid">
            <div class="form-group" style="grid-column:1/-1">
                <label class="form-label">Ketik Sparepart *</label>
                <div class="sp-autocomplete-wrap">
                    <input type="text" id="sp_search" class="form-control" placeholder="Ketik nama sparepart..." autocomplete="off" required>
                    <div class="sp-autocomplete-list" id="sp_list"></div>
                </div>
                <small id="stok_info" style="color:var(--text-muted);margin-top:4px;display:block"></small>
            </div>
            <div class="form-group">
                <label class="form-label">Harga Jual (Rp) *</label>
                <input type="number" name="selling_price" id="harga_input" class="form-control" min="0" step="500" required>
            </div>
            <div class="form-group">
                <label class="form-label">Jumlah Qty *</label>
                <input type="number" name="quantity" class="form-control" min="1" value="1" required>
            </div>
            <div class="form-group">
                <label class="form-label">Tanggal Transaksi *</label>
                <input type="date" name="transaction_date" class="form-control" value="<?= date('Y-m-d') ?>" required>
            </div>
        </div>
        <div class="modal-footer">
            <button type="button" class="btn btn-outline" onclick="closeModal('modalAdd')">Batal</button>
            <button type="submit" class="btn btn-primary">Simpan Transaksi</button>
        </div>
    </form>
</div>
</div>

<style>
.sp-autocomplete-wrap{position:relative;}
.sp-autocomplete-list{
    display:none;
    position:absolute;
    top:100%;left:0;right:0;
    max-height:220px;overflow-y:auto;
    background:var(--surface);
    border:1px solid var(--border);
    border-top:none;
    border-radius:0 0 var(--radius-sm) var(--radius-sm);
    box-shadow:var(--shadow);
    z-index:300;
}
.sp-autocomplete-list.active{display:block;}
.sp-ac-item{
    padding:.55rem .85rem;
    font-size:.84rem;
    cursor:pointer;
    transition:background .15s;
    border-bottom:1px solid var(--border);
    color:var(--text);
}
.sp-ac-item:last-child{border-bottom:none;}
.sp-ac-item:hover,.sp-ac-item.highlighted{background:var(--primary-glow);color:var(--primary);}
.sp-ac-item .sp-ac-stok{font-size:.75rem;color:var(--text-muted);margin-left:6px;}
.sp-ac-item mark{background:rgba(79,70,229,0.18);color:var(--primary);padding:0 1px;border-radius:2px;font-weight:600;}
.sp-ac-empty{padding:.7rem .85rem;font-size:.84rem;color:var(--text-muted);text-align:center;}
</style>

<script src="assets/js/app.js"></script>
<script>
// Sparepart data for autocomplete
const sparepartData = [
<?php
$spareparts_list->data_seek(0);
while($sp = $spareparts_list->fetch_assoc()):
?>
{id:<?= $sp['id'] ?>,label:"<?= addslashes($sp['merk_tipe_motor'].' – '.$sp['spek']) ?>",harga:<?= $sp['harga_jual'] ?>,stok:<?= $sp['stok'] ?>},
<?php endwhile; ?>
];

(function(){
    const input = document.getElementById('sp_search');
    const list  = document.getElementById('sp_list');
    const hiddenId = document.getElementById('sp_id_hidden');
    const hargaInput = document.getElementById('harga_input');
    const stokInfo = document.getElementById('stok_info');
    let highlightIdx = -1;

    function escapeHtml(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

    function highlightMatch(text, query){
        if(!query) return escapeHtml(text);
        const idx = text.toLowerCase().indexOf(query.toLowerCase());
        if(idx === -1) return escapeHtml(text);
        return escapeHtml(text.substring(0,idx))
             + '<mark>' + escapeHtml(text.substring(idx, idx+query.length)) + '</mark>'
             + escapeHtml(text.substring(idx+query.length));
    }

    function render(query){
        const q = query.trim().toLowerCase();
        if(q.length < 1){ list.classList.remove('active'); list.innerHTML=''; return; }
        const filtered = sparepartData.filter(s => s.label.toLowerCase().includes(q));
        highlightIdx = -1;
        if(filtered.length === 0){
            list.innerHTML = '<div class="sp-ac-empty">Tidak ditemukan sparepart dengan kata "<strong>'+escapeHtml(query.trim())+'</strong>"</div>';
        } else {
            list.innerHTML = filtered.map((s,i) =>
                '<div class="sp-ac-item" data-idx="'+i+'" data-id="'+s.id+'" data-harga="'+s.harga+'" data-stok="'+s.stok+'" data-label="'+escapeHtml(s.label)+'">'
                + highlightMatch(s.label, query.trim())
                + '<span class="sp-ac-stok">(Stok: '+s.stok+')</span>'
                + '</div>'
            ).join('');
        }
        list.classList.add('active');
    }

    function selectItem(el){
        const id = el.getAttribute('data-id');
        const harga = el.getAttribute('data-harga');
        const stok = el.getAttribute('data-stok');
        const label = el.getAttribute('data-label');
        hiddenId.value = id;
        input.value = label;
        hargaInput.value = harga;
        stokInfo.textContent = stok ? 'Stok tersedia: ' + stok + ' unit' : '';
        list.classList.remove('active');
        list.innerHTML = '';
    }

    input.addEventListener('input', function(){
        hiddenId.value = '';
        stokInfo.textContent = '';
        render(this.value);
    });

    input.addEventListener('focus', function(){
        if(this.value.trim().length >= 1) render(this.value);
    });

    list.addEventListener('mousedown', function(e){
        const item = e.target.closest('.sp-ac-item');
        if(item) selectItem(item);
    });

    input.addEventListener('keydown', function(e){
        const items = list.querySelectorAll('.sp-ac-item');
        if(!items.length) return;
        if(e.key === 'ArrowDown'){
            e.preventDefault();
            highlightIdx = Math.min(highlightIdx+1, items.length-1);
            items.forEach((el,i)=> el.classList.toggle('highlighted', i===highlightIdx));
            items[highlightIdx].scrollIntoView({block:'nearest'});
        } else if(e.key === 'ArrowUp'){
            e.preventDefault();
            highlightIdx = Math.max(highlightIdx-1, 0);
            items.forEach((el,i)=> el.classList.toggle('highlighted', i===highlightIdx));
            items[highlightIdx].scrollIntoView({block:'nearest'});
        } else if(e.key === 'Enter' && highlightIdx >= 0){
            e.preventDefault();
            selectItem(items[highlightIdx]);
        }
    });

    document.addEventListener('click', function(e){
        if(!e.target.closest('.sp-autocomplete-wrap')){
            list.classList.remove('active');
        }
    });

    // Validate: make sure a sparepart is selected before submit
    const form = input.closest('form');
    form.addEventListener('submit', function(e){
        if(!hiddenId.value){
            e.preventDefault();
            input.focus();
            input.style.borderColor = 'var(--danger)';
            stokInfo.textContent = '⚠️ Pilih sparepart dari daftar hasil pencarian';
            stokInfo.style.color = 'var(--danger)';
            setTimeout(()=>{
                input.style.borderColor = '';
                stokInfo.style.color = 'var(--text-muted)';
            }, 3000);
        }
    });
})();
</script>
</body>
</html>
