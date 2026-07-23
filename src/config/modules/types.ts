/**
 * Satu item di sidebar module (menu navigasi kiri).
 */
export interface ModuleMenuItem {
  /** Label tampil di sidebar */
  label: string;
  /** Class icon Font Awesome, e.g. 'fas fa-list' */
  icon: string;
  /** Path tujuan router, e.g. '/employee/list' */
  to: string;
  /**
   * Kode RBAC permission yang dibutuhkan untuk menampilkan item ini.
   * Jika tidak diisi, item selalu tampil.
   */
  permission?: string;
}

/**
 * Konfigurasi satu module aplikasi.
 * Setiap module memiliki card di halaman menu dan sidebar sendiri.
 */
export interface ModuleConfig {
  /** Unique key, harus sesuai dengan `route.meta.moduleKey` */
  key: string;
  /** Nama module, ditampilkan di menu card & navbar */
  title: string;
  /** Deskripsi singkat, ditampilkan di menu card */
  description: string;
  /** Class icon Font Awesome untuk menu card, e.g. 'fas fa-users' */
  icon: string;
  /** Base path route module, e.g. '/employee' */
  basePath: string;
  /** Daftar item sidebar module */
  sidebar: ModuleMenuItem[];
  /**
   * Kode RBAC permission untuk menampilkan module card di halaman menu.
   * Jika tidak diisi, module selalu tampil.
   */
  permission?: string;
}
