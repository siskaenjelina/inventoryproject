-- ============================================================
-- DATABASE: INVENTORISPAREPART - SISKA MAJU MOTOR
-- Dibuat ulang lengkap: struktur tabel + data barang
-- Total Data: 62 Oli + 24 Sparepart + 25 Bearing = 111 item
-- Urutan  : A-Z berdasarkan spek (nama barang)
-- Catatan : harga_jual = 100 berarti belum diisi, silakan
--           update manual melalui web (menu Kelola Data)
-- ============================================================

CREATE DATABASE IF NOT EXISTS inventorisparepart
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE inventorisparepart;

-- ============================================================
-- TABEL: users (login admin)
-- ============================================================
CREATE TABLE IF NOT EXISTS users (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    username   VARCHAR(100) NOT NULL UNIQUE,
    password   VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert default admin jika belum ada
INSERT IGNORE INTO users (username, password)
VALUES ('admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi');
-- Password default: password

-- ============================================================
-- TABEL: categories (kategori barang)
-- ============================================================
CREATE TABLE IF NOT EXISTS categories (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(100) NOT NULL,
    description TEXT,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT IGNORE INTO categories (id, name, description) VALUES
(1, 'Aksesoris', ''),
(2, 'Ban', ''),
(3, 'Bearing', ''),
(4, 'Busi', ''),
(5, 'Kampas Rem', ''),
(6, 'Kelistrikan', ''),
(7, 'Oli Mesin', '');

-- ============================================================
-- TABEL: spareparts (stok barang)
-- ============================================================
CREATE TABLE IF NOT EXISTS spareparts (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    merk_tipe_motor VARCHAR(255),
    spek            VARCHAR(255) NOT NULL,
    harga_modal     DECIMAL(12,2) DEFAULT 0,
    harga_jual      DECIMAL(12,2) DEFAULT 0,
    stok            INT DEFAULT 0,
    min_stok        INT DEFAULT 5,
    category_id     INT DEFAULT NULL,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================
-- TABEL: transactions (riwayat transaksi)
-- ============================================================
CREATE TABLE IF NOT EXISTS transactions (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    sparepart_id  INT,
    type          ENUM('masuk','keluar') NOT NULL,
    qty           INT NOT NULL,
    harga         DECIMAL(12,2) DEFAULT 0,
    note          TEXT,
    created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sparepart_id) REFERENCES spareparts(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================
-- HAPUS DATA LAMA (agar tidak duplikat saat re-import)
-- ============================================================
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE transactions;
TRUNCATE TABLE spareparts;
SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================
-- INSERT DATA SPAREPART (111 item, urutan A-Z berdasarkan spek)
-- harga_jual = 100 artinya BELUM DIISI, silakan update di web
-- ============================================================

INSERT INTO spareparts (merk_tipe_motor, spesifikasi, harga_modal, harga_jual, stok, min_stok, category_id) VALUES

-- === A ===
('MATIC & BEBEK',                                                    'AKI GTZ-5 S',               120000.00,    100.00,  2, 3, 1),
('Vario 125, SCOOPY FI, PCX150, CBR150, SONIC150',                   'AKI GTZ-6 V',                13000.00,    100.00,  2, 3, 2),
('VARIO 125/150, BEAT, SCOOPY, CB150R, NMAX, SATRIA FU',             'AKI GTZ-7 S',               156000.00,    100.00,  2, 3, 2),
('Mio sporty',                                                       'As kick Selah 5TL',          10000.00,    100.00,  5, 5, 2),

-- === B ===
('Universal',                                                        'Bearing ARTCO Gerobak Sorong',  7000.00,  20000.00, 20, 5, 3),
('Universal',                                                        'Bearing HONDA 6201',            7000.00,  20000.00, 20, 5, 3),
('Universal',                                                        'Bearing HONDA 6202',            7000.00,  20000.00, 20, 5, 3),
('Universal',                                                        'Bearing HONDA 6300',            7000.00,  20000.00, 20, 5, 3),
('Universal',                                                        'Bearing HONDA 63000',           7000.00,  20000.00, 20, 5, 3),
('Universal',                                                        'Bearing HONDA 6301 RS',         7000.00,  20000.00, 20, 5, 3),
('Universal',                                                        'Bearing KOYO 6302 RMX',        20000.00,  30000.00, 10, 5, 3),
('Universal',                                                        'Bearing NKN 6000 ZZ',           7000.00,  20000.00, 20, 5, 3),
('Universal',                                                        'Bearing NKN 6001 2RS',          8000.00,  20000.00, 20, 5, 3),
('Universal',                                                        'Bearing NKN 6004 ZZ',          12000.00,  20000.00, 10, 5, 3),
('Universal',                                                        'Bearing NKN 607 2RS (Mini)',     7000.00,  20000.00, 20, 5, 3),
('Universal',                                                        'Bearing NKN 62/22 2RS',        17000.00,  25000.00, 20, 5, 3),
('Universal',                                                        'Bearing NKN 6201 2RS',          9000.00,  20000.00, 20, 5, 3),
('Universal',                                                        'Bearing NKN 6201 ZZ',           8000.00,  20000.00, 20, 5, 3),
('Universal',                                                        'Bearing NKN 6202 2RS',         12000.00,  25000.00, 20, 5, 3),
('Universal',                                                        'Bearing NKN 6203 ZZ',          12000.00,  20000.00, 20, 5, 3),
('Universal',                                                        'Bearing NKN 6205 ZZ',          20000.00,  30000.00, 10, 5, 3),
('Universal',                                                        'Bearing NKN 6206 2RS',         28000.00,  35000.00, 10, 5, 3),
('Universal',                                                        'Bearing NKN 629 2RS (Mini)',     7000.00,  20000.00, 20, 5, 3),
('Universal',                                                        'Bearing NKN 6300 2RS',         12000.00,  20000.00, 10, 5, 3),
('Universal',                                                        'Bearing NKN 6300 ZZ',          11000.00,  20000.00, 10, 5, 3),
('Universal',                                                        'Bearing NKN 6301 2RS',          9000.00,  20000.00, 20, 5, 3),
('Universal',                                                        'Bearing NKN 6301 ZZ',          11000.00,  20000.00, 10, 5, 3),
('Universal',                                                        'Bearing NKN 6304 2RS',         22000.00,  30000.00, 10, 5, 3),
('Universal',                                                        'Bearing NKN 6901 ZZ',          11000.00,  20000.00, 10, 5, 3),
('Universal',                                                        'Bohlam LED Osram',             28000.00,  40000.00,  6, 5, 2),
('Mega PRO, Tiger',                                                  'Busi NGK D8EA',                 15000.00,  25000.00, 20, 5, 2),
('MIO, JUPITER, GRAND, VEGA, SUPRA FIT',                             'Busi Z9Y CHAMPION',             15000.00,  25000.00, 20, 5, 2),

-- === C ===
('Semua Motor',                                                      'CASTROL 2T',                   46000.00,  54000.00, 10, 5, 1),
('Semua Motor',                                                      'CASTROL ACTIV 0,8L',           34000.00,  45000.00, 10, 5, 1),
('Semua Motor',                                                      'CASTROL ACTIV MATIC',          53000.00,  53000.00, 10, 5, 1),
('Semua Motor',                                                      'CASTROL GO 0,8',               36000.00,  45000.00, 10, 5, 1),
('Semua Motor',                                                      'CASTROL MATIC',                42000.00,  54000.00, 10, 5, 1),
('Semua Motor',                                                      'CASTROL POWER 0,8L',           42000.00,  55000.00, 10, 5, 1),
('Semua Motor',                                                      'CASTROL POWER 1L',             50000.00,  58000.00, 10, 5, 1),
('Mio',                                                              'Coil Penyalaan 5TL',           25000.00,  35000.00,  3, 5, 2),

-- === E ===
('Semua Motor',                                                      'ENDURO 0,8L',                  39000.00,  47000.00, 10, 5, 1),
('Semua Motor',                                                      'ENDURO 1L',                    45000.00,  53000.00, 10, 5, 1),
('Semua Motor',                                                      'ENDURO MATIC 0,8L',            44000.00,  52000.00, 10, 5, 1),
('Semua Motor',                                                      'ENDURO MATIC 1L',              48000.00,  57000.00, 10, 5, 1),
('Semua Motor',                                                      'ENDURO RACING 1L',             56000.00,  63000.00, 10, 5, 1),
('Semua Motor',                                                      'ENEOS 4T',                     40000.00,  47000.00, 10, 5, 1),
('Semua Motor',                                                      'EVALUBE 2T',                   27000.00,  35000.00, 10, 5, 1),
('Semua Motor',                                                      'EVALUBE 2T PRO',               34000.00,  42000.00, 10, 5, 1),
('Semua Motor',                                                      'EVALUBE 4T',                   30000.00,  38000.00, 10, 5, 1),
('Semua Motor',                                                      'EVALUBE MATIC',                34000.00,  42000.00, 10, 5, 1),
('Semua Motor',                                                      'EVALUBE SCOOTER 4T',           34000.00,  42000.00, 10, 5, 1),

-- === F ===
('Semua Motor',                                                      'FEDERAL 0,8L',                 38000.00,  46000.00, 10, 5, 1),
('Semua Motor',                                                      'FEDERAL 1L',                   50000.00,  58000.00, 10, 5, 1),
('Semua Motor',                                                      'FEDERAL MATIC',                52000.00,  60000.00, 10, 5, 1),
('Semua Motor',                                                      'FEDERAL RACING 1L',            53000.00,  65000.00, 10, 5, 1),
('Semua Motor',                                                      'FEDERAL XX 0,8L',              44000.00,  57000.00, 10, 5, 1),
('Semua Motor',                                                      'FEDERAL XX 1L',                44000.00,  53000.00, 10, 5, 1),

-- === G ===
('Force 1-F1ZR, GL 100-Pro, Neotech, Tiger, Megapro, Satria 2T',    'Gasket Knalpot',                5000.00,   10000.00, 30, 5, 2),

-- === I ===
('Semua Motor',                                                      'INDEMITSU 2T',                 54000.00,  65000.00, 10, 5, 1),

-- === K ===
('Honda',                                                            'Kaca Spion',                   13000.00,   25000.00, 10, 5, 2),
('MIO, JUPITER MX',                                                  'Kampas Rem Belakang 5MX',      31000.00,   45000.00, 20, 5, 2),
('Mio J 54P',                                                        'Karet Head',                    5000.00,   15000.00, 10, 5, 2),
('Vario 125 KZR',                                                    'Karet Seal Head',               5000.00,   15000.00, 10, 5, 2),

-- === M ===
('Semua Motor',                                                      'MESRAN 0,8L',                  40000.00,  48000.00, 10, 5, 1),
('Semua Motor',                                                      'MESRAN 1L',                    42000.00,  51000.00, 10, 5, 1),
('Semua Motor',                                                      'MESRAN B',                     40000.00,  45000.00, 10, 5, 1),
('Universal',                                                        'Minyak Rem',                    5000.00,  10000.00, 25, 5, 2),
('Semua Motor',                                                      'MOTUL 1L',                     60000.00, 100000.00,  5, 5, 1),
('Semua Motor',                                                      'MOTUL MATIC 0,8L',             51000.00,  65000.00, 10, 5, 1),
('Semua Motor',                                                      'MPX 1 0,8L',                   49000.00,  56000.00, 10, 5, 1),
('Semua Motor',                                                      'MPX 1 1L',                     55000.00,  62000.00, 10, 5, 1),
('Semua Motor',                                                      'MPX 2 0,65L',                  43000.00,  55000.00, 10, 5, 1),
('Semua Motor',                                                      'MPX 2 0,8L',                   52000.00,  60000.00, 10, 5, 1),

-- === P ===
('mio 5TL',                                                          'Per As Shock Depan',           13000.00,   20000.00,  6, 5, 2),
('BEAT, VARIO, SCOOPY, MEGAPRO, TIGER, GL PRO',                      'Per Kampas Rem',               25000.00,   35000.00, 30, 5, 2),
('King, Jupiter MX',                                                 'Piringan Disc 2PV',            74000.00,   90000.00,  2, 3, 2),
('Jupiter Z, Jupiter MX',                                            'Piringan Disc 5TP',            47000.00,   57000.00,  2, 3, 2),
('Vario, Beat',                                                      'Piringan Disc KVB',            39000.00,  45000.00,  5, 3, 2),
('Semua Motor',                                                      'PRIMA XP 1L',                  45000.00,  53000.00, 10, 5, 1),

-- === R ===
('Semua Motor',                                                      'REPSOL 0,8L',                  35000.00,  45000.00, 10, 5, 1),
('Semua Motor',                                                      'REPSOL 1L',                    42000.00,  50000.00, 10, 5, 1),
('Semua Motor',                                                      'REPSOL MATIC 0,8L',            35000.00,  43000.00, 10, 5, 1),

-- === S ===
('BEAT POP, BEAT ESP',                                               'Seal Kruk As Kiri K44',         3000.00,  12000.00, 15, 5, 2),
('VEGA R OLD',                                                       'Selahan Engkol',               21000.00,  30000.00,  3, 5, 2),
('Semua Motor',                                                      'SGO 0,8L',                     36000.00,  46000.00, 10, 5, 1),
('Semua Motor',                                                      'SGO 1L',                       44000.00,  53000.00, 10, 5, 1),
('Semua Motor',                                                      'SHEL 2T',                      34000.00,  42000.00, 10, 5, 1),
('Semua Motor',                                                      'SHEL AX-5 0,8L',               42000.00,  50000.00, 10, 5, 1),
('Semua Motor',                                                      'SHEL AX-5 1L',                 52000.00,  65000.00, 10, 5, 1),
('Semua Motor',                                                      'SHEL AX-5 4T 0,8L',            52000.00,  62000.00, 10, 5, 1),
('Semua Motor',                                                      'SHEL AX-5 MATIC',              41000.00,  50000.00, 10, 5, 1),
('Semua Motor',                                                      'SHEL AX-7 0,8L',               52000.00,  60000.00, 10, 5, 1),
('Semua Motor',                                                      'SHEL AX-7 1L',                 56000.00,  65000.00, 10, 5, 1),
('Semua Motor',                                                      'SHEL AX-7 MATIC 1L',           57000.00,  66000.00, 10, 5, 1),
('Semua Motor',                                                      'SHEL HELIX 1L',                73000.00,  85000.00,  5, 5, 1),
('Universal',                                                        'Soket Fitting Lampu Sein',      7000.00,  12000.00, 30, 5, 2),
('Semua Motor',                                                      'SPX 1 (1200mL)',               62000.00,  70000.00, 10, 5, 1),
('Semua Motor',                                                      'SPX 1 0,8L',                   52000.00,  60000.00, 10, 5, 1),
('Semua Motor',                                                      'SPX 2 0,65L',                  60000.00,  67000.00, 10, 5, 1),
('Semua Motor',                                                      'SPX 2 0,8L',                   62000.00,  69000.00, 10, 5, 1),

-- === T ===
('Universal',                                                        'Threebond 25gr',                9000.00,  15000.00, 20, 5, 2),
('Semua Motor',                                                      'TOP 1 0,8L',                   35000.00,  42000.00, 10, 5, 1),
('Semua Motor',                                                      'TOP 1 1L',                     35000.00,  43000.00, 10, 5, 1),
('Semua Motor',                                                      'TOP 1 MATIC',                  35000.00,  42000.00, 10, 5, 1),

-- === W ===
('Universal',                                                        'WD-40 40ML',                   40000.00,    100.00,  5, 5, 2),

-- === Y ===
('Semua Motor',                                                      'YAMAHALUBE GOLD 0,8L',         45000.00,  54000.00, 10, 5, 1),
('Semua Motor',                                                      'YAMAHALUBE MATIC (KUNING)',    43000.00,  52000.00, 10, 5, 1),
('Semua Motor',                                                      'YAMAHALUBE SILVER',            43000.00,  52000.00, 10, 5, 1),
('Semua Motor',                                                      'YAMAHALUBE SPORT 1L',          52000.00,  62000.00, 10, 5, 1),
('Semua Motor',                                                      'YAMAHALUBE SUPER MATIC 1L',    66000.00,  75000.00,  5, 5, 1),
('Semua Motor',                                                      'YAMAHALUBE SUPER SPORT 4T',    75000.00,  85000.00,  5, 5, 1);

-- ============================================================
-- SELESAI
-- Total: 62 Oli Mesin | 24 Sparepart | 25 Bearing = 111 item
-- Semua sudah memiliki category_id
-- Urutan: A-Z berdasarkan kolom 'spek'
-- harga_jual = 100 = belum diisi, silakan update di web
-- ============================================================