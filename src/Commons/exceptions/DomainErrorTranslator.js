const InvariantError = require("./InvariantError");
const NotFoundError = require("./NotFoundError");

const DomainErrorTranslator = {
  translate(error) {
    return DomainErrorTranslator._directories[error.message] || error;
  },
};

DomainErrorTranslator._directories = {
  "MEMBER.NOT_CONTAIN_PHONE": new InvariantError(
    "tidak dapat membuat member baru karena properti phone tidak ada"
  ),
  // Payment errors
  "PAYMENT.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat membuat pembayaran baru karena properti yang dibutuhkan tidak ada"
  ),
  "PAYMENT.NOT_MEET_DATA_TYPE_SPECIFICATION": new InvariantError(
    "tidak dapat membuat pembayaran baru karena tipe data tidak sesuai"
  ),
  "PAYMENT.INVALID_PAYMENT_METHOD": new InvariantError(
    "metode pembayaran tidak valid"
  ),
  "PAYMENT.INVALID_AMOUNT": new InvariantError("jumlah pembayaran tidak valid"),
  "PAYMENT_REPOSITORY.METHOD_NOT_IMPLEMENTED": new InvariantError(
    "method repository belum diimplementasikan"
  ),

  // Transaction discount errors
  "TRANSACTION.DISCOUNT_CANNOT_BE_NEGATIVE": new InvariantError(
    "discount tidak boleh negatif"
  ),
  "TRANSACTION.DISCOUNT_EXCEEDS_TOTAL_AMOUNT": new InvariantError(
    "discount tidak boleh melebihi total pembayaran"
  ),
  "TRANSACTION.INVALID_ITEM_TYPE": new InvariantError(
    "tipe item harus FRAME atau LENS"
  ),

  // Existing translations
  "NEW_COMMENT.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat membuat comment baru karena properti yang dibutuhkan tidak ada"
  ),
  "NEW_COMMENT.NOT_MEET_DATA_SPESIFICATION": new InvariantError(
    "tidak dapat membuat comment baru karena tipe data tidak sesuai"
  ),
  "DETAIL_THREAD.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat membuat thread baru karena properti yang dibutuhkan tidak ada"
  ),
  "DETAIL_THREAD.NOT_MEET_DATA_TYPE_SPECIFICATION": new InvariantError(
    "tidak dapat membuat thread baru karena Type Data tidak sesuai Silahkan cek kembali"
  ),
  "REGISTER_USER.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat membuat user baru karena properti yang dibutuhkan tidak ada"
  ),
  "REGISTER_USER.NOT_MEET_DATA_TYPE_SPECIFICATION": new InvariantError(
    "tidak dapat membuat user baru karena tipe data tidak sesuai"
  ),
  "REGISTER_USER.USERNAME_LIMIT_CHAR": new InvariantError(
    "tidak dapat membuat user baru karena karakter username melebihi batas limit"
  ),
  "REGISTER_USER.USERNAME_CONTAIN_RESTRICTED_CHARACTER": new InvariantError(
    "tidak dapat membuat user baru karena username mengandung karakter terlarang"
  ),
  "USER_LOGIN.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "harus mengirimkan email/username dan password"
  ),
  "USER_LOGIN.NOT_MEET_DATA_TYPE_SPECIFICATION": new InvariantError(
    "email/username dan password harus string"
  ),
  "REFRESH_AUTHENTICATION_USE_CASE.NOT_CONTAIN_REFRESH_TOKEN":
    new InvariantError("harus mengirimkan token refresh"),
  "REFRESH_AUTHENTICATION_USE_CASE.PAYLOAD_NOT_MEET_DATA_TYPE_SPECIFICATION":
    new InvariantError("refresh token harus string"),
  "DELETE_AUTHENTICATION_USE_CASE.NOT_CONTAIN_REFRESH_TOKEN":
    new InvariantError("harus mengirimkan token refresh"),
  "DELETE_AUTHENTICATION_USE_CASE.PAYLOAD_NOT_MEET_DATA_TYPE_SPECIFICATION":
    new InvariantError("refresh token harus string"),
  "NEW_THREAD.NOT_MEET_DATA_TYPE_SPECIFICATION": new InvariantError(
    "tidak dapat membuat thread baru karena Type Data tidak sesuai Silahkan cek kembali"
  ),
  "NEW_THREAD.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat membuat thread baru karena property tidak lengkap Silahkan cek kembali"
  ),

  // Add new error translations for Lens
  "NEW_LENS.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat membuat lens baru karena properti yang dibutuhkan tidak ada"
  ),
  "NEW_LENS.NOT_MEET_DATA_TYPE_SPECIFICATION": new InvariantError(
    "tidak dapat membuat lens baru karena tipe data tidak sesuai"
  ),

  // Add new error translations for Frame
  "NEW_FRAME.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat membuat frame baru karena properti yang dibutuhkan tidak ada"
  ),
  "NEW_FRAME.NOT_MEET_DATA_TYPE_SPECIFICATION": new InvariantError(
    "tidak dapat membuat frame baru karena tipe data tidak sesuai"
  ),

  // Add new error translations for Product operations
  "PRODUCT_REPOSITORY.NOT_FOUND": new InvariantError("produk tidak ditemukan"),
  "PRODUCT_REPOSITORY.METHOD_NOT_IMPLEMENTED": new InvariantError(
    "product repository belum diimplementasikan"
  ),
  "PRODUCT_REPOSITORY.INVALID_TYPE": new InvariantError(
    "tipe produk tidak valid"
  ),
  "PRODUCT_REPOSITORY.STOCK_NOT_ENOUGH": new InvariantError(
    "stok produk tidak mencukupi"
  ),
  "PRODUCT_REPOSITORY.INVALID_PRICE": new InvariantError("harga tidak valid"),
  "PRODUCT_REPOSITORY.SUPPLIER_NOT_FOUND": new InvariantError(
    "supplier tidak ditemukan"
  ),

  // Add new error translations for Member
  "MEMBER.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat membuat member baru karena properti yang dibutuhkan tidak ada"
  ),
  "MEMBER.NOT_MEET_DATA_TYPE_SPECIFICATION": new InvariantError(
    "tidak dapat membuat member baru karena tipe data tidak sesuai"
  ),
  "MEMBER.NOT_FOUND": new NotFoundError("member tidak ditemukan"),
  "MEMBER_REPOSITORY.METHOD_NOT_IMPLEMENTED": new InvariantError(
    "method repository belum diimplementasikan"
  ),

  // Add new error translations for Prescription
  "NEW_PRESCRIPTION.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat membuat resep baru karena properti yang dibutuhkan tidak ada"
  ),
  "NEW_PRESCRIPTION.NOT_MEET_DATA_TYPE_SPECIFICATION": new InvariantError(
    "tidak dapat membuat resep baru karena tipe data tidak sesuai"
  ),
  "PRESCRIPTION_REPOSITORY.NOT_FOUND": new NotFoundError(
    "resep tidak ditemukan"
  ),
  "PRESCRIPTION_REPOSITORY.METHOD_NOT_IMPLEMENTED": new InvariantError(
    "method repository belum diimplementasikan"
  ),

  // Add new error translations for GetPrescription
  "GET_PRESCRIPTION.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat mengambil prescription karena properti yang dibutuhkan tidak ada"
  ),
  "GET_PRESCRIPTION.NOT_MEET_DATA_TYPE_SPECIFICATION": new InvariantError(
    "tidak dapat mengambil prescription karena tipe data tidak sesuai"
  ),

  // Add new error translations for Supplier
  "SUPPLIER.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat membuat supplier baru karena properti yang dibutuhkan tidak ada"
  ),
  "SUPPLIER.NOT_MEET_DATA_TYPE_SPECIFICATION": new InvariantError(
    "tidak dapat membuat supplier baru karena tipe data tidak sesuai"
  ),
  "SUPPLIER_REPOSITORY.NOT_FOUND": new NotFoundError(
    "supplier tidak ditemukan"
  ),
  "SUPPLIER_REPOSITORY.METHOD_NOT_IMPLEMENTED": new InvariantError(
    "supplier repository belum diimplementasikan"
  ),

  // Add new error translations for Transaction
  "TRANSACTION.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat membuat transaksi baru karena properti yang dibutuhkan tidak ada"
  ),
  "TRANSACTION.NOT_MEET_DATA_TYPE_SPECIFICATION": new InvariantError(
    "tidak dapat membuat transaksi baru karena tipe data tidak sesuai"
  ),
  "TRANSACTION.INVALID_DOWN_PAYMENT": new InvariantError(
    "uang muka tidak boleh lebih besar dari total pembayaran"
  ),
  "TRANSACTION.INVALID_REMAINING_PAYMENT": new InvariantError(
    "sisa pembayaran tidak sesuai dengan perhitungan"
  ),
  "TRANSACTION.INVALID_STATUS": new InvariantError(
    "status transaksi tidak valid"
  ),
  "TRANSACTION_REPOSITORY.NOT_FOUND": new NotFoundError(
    "transaksi tidak ditemukan"
  ),
  "TRANSACTION_REPOSITORY.METHOD_NOT_IMPLEMENTED": new InvariantError(
    "method repository belum diimplementasikan"
  ),

  // Add new error translations for GlassesSet
  "GLASSES_SET.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat membuat set kacamata baru karena properti yang dibutuhkan tidak ada"
  ),
  "GLASSES_SET.NOT_MEET_DATA_TYPE_SPECIFICATION": new InvariantError(
    "tidak dapat membuat set kacamata baru karena tipe data tidak sesuai"
  ),
  "GLASSES_SET.INVALID_SET_TYPE": new InvariantError(
    "tipe set kacamata tidak valid"
  ),
  "GLASSES_SET.PRESCRIPTION_REQUIRED": new InvariantError(
    "resep kacamata wajib ada untuk pembelian lensa"
  ),

  // Add new error translations for TransactionItem
  "TRANSACTION_ITEM.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat membuat item transaksi baru karena properti yang dibutuhkan tidak ada"
  ),
  "TRANSACTION_ITEM.NOT_MEET_DATA_TYPE_SPECIFICATION": new InvariantError(
    "tidak dapat membuat item transaksi baru karena tipe data tidak sesuai"
  ),
  "TRANSACTION_ITEM.INVALID_ITEM_TYPE": new InvariantError(
    "tipe item tidak valid"
  ),
  "TRANSACTION_ITEM.INVALID_QUANTITY": new InvariantError(
    "jumlah item harus lebih dari 0"
  ),
  "TRANSACTION_ITEM.INVALID_PRICE": new InvariantError(
    "harga item harus lebih dari 0"
  ),
  "TRANSACTION_ITEM.INVALID_SUBTOTAL": new InvariantError(
    "subtotal tidak sesuai dengan perhitungan"
  ),
  "TRANSACTION_ITEM.PRICE_MISMATCH": new InvariantError(
    "harga tidak sesuai dengan harga produk di database"
  ),

  // Add new error translations for GetMembers
  "GET_MEMBERS.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat mengambil data member karena properti yang dibutuhkan tidak ada"
  ),
  "GET_MEMBERS.NOT_MEET_DATA_TYPE_SPECIFICATION": new InvariantError(
    "tidak dapat mengambil data member karena tipe data tidak sesuai"
  ),

  // Add new error translations for GetFrame
  "GET_FRAME.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat memvalidasi frame karena properti yang dibutuhkan tidak ada"
  ),
  "GET_FRAME.NOT_MEET_DATA_TYPE_SPECIFICATION": new InvariantError(
    "tidak dapat memvalidasi frame karena tipe data tidak sesuai"
  ),

  // Add new error translations for GetLens
  "GET_LENS.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat memvalidasi lens karena properti yang dibutuhkan tidak ada"
  ),
  "GET_LENS.NOT_MEET_DATA_TYPE_SPECIFICATION": new InvariantError(
    "tidak dapat memvalidasi lens karena tipe data tidak sesuai"
  ),

  // Add new error translations for MenuItem
  "NEW_MENU_ITEM.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat membuat menu item baru karena properti yang dibutuhkan tidak ada"
  ),
  "NEW_MENU_ITEM.NOT_MEET_DATA_TYPE_SPECIFICATION": new InvariantError(
    "tidak dapat membuat menu item baru karena tipe data tidak sesuai"
  ),
  "NEW_MENU_ITEM.NAME_CANNOT_BE_EMPTY": new InvariantError(
    "nama menu item tidak boleh kosong"
  ),
  "NEW_MENU_ITEM.NAME_TOO_LONG": new InvariantError(
    "nama menu item terlalu panjang, maksimal 255 karakter"
  ),
  "NEW_MENU_ITEM.PRICE_MUST_BE_POSITIVE": new InvariantError(
    "harga menu item harus lebih dari 0"
  ),
  "NEW_MENU_ITEM.PRICE_TOO_MANY_DECIMAL_PLACES": new InvariantError(
    "harga menu item maksimal 2 angka di belakang koma"
  ),
  "NEW_MENU_ITEM.CATEGORY_ID_MUST_BE_POSITIVE": new InvariantError(
    "ID kategori harus berupa angka positif"
  ),

  // Add error translations for MenuCategory
  "NEW_MENU_CATEGORY.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat membuat kategori menu baru karena properti yang dibutuhkan tidak ada"
  ),
  "NEW_MENU_CATEGORY.NOT_MEET_DATA_TYPE_SPECIFICATION": new InvariantError(
    "tidak dapat membuat kategori menu baru karena tipe data tidak sesuai"
  ),
  "NEW_MENU_CATEGORY.NAME_CANNOT_BE_EMPTY": new InvariantError(
    "nama kategori menu tidak boleh kosong"
  ),

  // Add error translations for Order
  "NEW_ORDER.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat membuat order baru karena properti yang dibutuhkan tidak ada"
  ),
  "NEW_ORDER.NOT_MEET_DATA_TYPE_SPECIFICATION": new InvariantError(
    "tidak dapat membuat order baru karena tipe data tidak sesuai"
  ),
  "NEW_ORDER.SESSION_ID_MUST_BE_POSITIVE": new InvariantError(
    "ID session harus berupa angka positif"
  ),

  // Add error translations for OrderItem
  "NEW_ORDER_ITEM.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat membuat order item baru karena properti yang dibutuhkan tidak ada"
  ),
  "NEW_ORDER_ITEM.NOT_MEET_DATA_TYPE_SPECIFICATION": new InvariantError(
    "tidak dapat membuat order item baru karena tipe data tidak sesuai"
  ),
  "NEW_ORDER_ITEM.QUANTITY_MUST_BE_POSITIVE": new InvariantError(
    "jumlah order item harus lebih dari 0"
  ),
  "NEW_ORDER_ITEM.PRICE_MUST_BE_POSITIVE": new InvariantError(
    "harga order item harus lebih dari 0"
  ),

  // Add error translations for DiningSession
  "NEW_DINING_SESSION.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat membuat dining session baru karena properti yang dibutuhkan tidak ada"
  ),
  "NEW_DINING_SESSION.NOT_MEET_DATA_TYPE_SPECIFICATION": new InvariantError(
    "tidak dapat membuat dining session baru karena tipe data tidak sesuai"
  ),
  "NEW_DINING_SESSION.TABLE_ID_MUST_BE_POSITIVE": new InvariantError(
    "ID meja harus berupa angka positif"
  ),
  "NEW_DINING_SESSION.STARTED_BY_ID_MUST_BE_POSITIVE": new InvariantError(
    "ID user yang memulai session harus berupa angka positif"
  ),

  // Add error translations for RestaurantTable
  "NEW_RESTAURANT_TABLE.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat membuat meja restoran baru karena properti yang dibutuhkan tidak ada"
  ),
  "NEW_RESTAURANT_TABLE.NOT_MEET_DATA_TYPE_SPECIFICATION": new InvariantError(
    "tidak dapat membuat meja restoran baru karena tipe data tidak sesuai"
  ),
  "NEW_RESTAURANT_TABLE.CODE_CANNOT_BE_EMPTY": new InvariantError(
    "kode meja tidak boleh kosong"
  ),
  "NEW_RESTAURANT_TABLE.CAPACITY_MUST_BE_POSITIVE": new InvariantError(
    "kapasitas meja harus lebih dari 0"
  ),

  // Add error translations for User
  "NEW_USER.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat membuat user baru karena properti yang dibutuhkan tidak ada"
  ),
  "NEW_USER.NOT_MEET_DATA_TYPE_SPECIFICATION": new InvariantError(
    "tidak dapat membuat user baru karena tipe data tidak sesuai"
  ),
  "NEW_USER.FULL_NAME_CANNOT_BE_EMPTY": new InvariantError(
    "nama lengkap user tidak boleh kosong"
  ),
  "NEW_USER.INVALID_USER_ROLE": new InvariantError(
    "role user tidak valid, harus chef, waiter, atau admin"
  ),
  "NEW_USER.INVALID_EMAIL_FORMAT": new InvariantError(
    "format email tidak valid"
  ),

  // Repository error translations
  "MENU_ITEM_REPOSITORY.NOT_FOUND": new NotFoundError(
    "menu item tidak ditemukan"
  ),
  "MENU_ITEM_REPOSITORY.METHOD_NOT_IMPLEMENTED": new InvariantError(
    "method repository belum diimplementasikan"
  ),
  "MENU_CATEGORY_REPOSITORY.NOT_FOUND": new NotFoundError(
    "kategori menu tidak ditemukan"
  ),
  "MENU_CATEGORY_REPOSITORY.METHOD_NOT_IMPLEMENTED": new InvariantError(
    "method repository belum diimplementasikan"
  ),
  "ORDER_REPOSITORY.NOT_FOUND": new NotFoundError("order tidak ditemukan"),
  "ORDER_REPOSITORY.METHOD_NOT_IMPLEMENTED": new InvariantError(
    "method repository belum diimplementasikan"
  ),
  "DINING_SESSION_REPOSITORY.NOT_FOUND": new NotFoundError(
    "dining session tidak ditemukan"
  ),
  "DINING_SESSION_REPOSITORY.METHOD_NOT_IMPLEMENTED": new InvariantError(
    "method repository belum diimplementasikan"
  ),
  "RESTAURANT_TABLE_REPOSITORY.NOT_FOUND": new NotFoundError(
    "meja restoran tidak ditemukan"
  ),
  "RESTAURANT_TABLE_REPOSITORY.METHOD_NOT_IMPLEMENTED": new InvariantError(
    "method repository belum diimplementasikan"
  ),
  "USER_REPOSITORY.NOT_FOUND": new NotFoundError("user tidak ditemukan"),
  "USER_REPOSITORY.METHOD_NOT_IMPLEMENTED": new InvariantError(
    "method repository belum diimplementasikan"
  ),

  // Session errors
  "CREATE_SESSION.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat membuat sesi karena properti yang dibutuhkan tidak ada"
  ),
  "CREATE_SESSION.NOT_MEET_DATA_TYPE_SPECIFICATION": new InvariantError(
    "tidak dapat membuat sesi karena tipe data tidak sesuai"
  ),
  SESSION_ALREADY_ACTIVE_FOR_TABLE: new InvariantError(
    "meja sudah memiliki sesi aktif"
  ),
  "CLOSE_SESSION.INVALID_SESSION_ID": new InvariantError("ID sesi tidak valid"),
  SESSION_NOT_FOUND: new NotFoundError("sesi tidak ditemukan"),
  TABLE_NOT_FOUND: new NotFoundError("meja tidak ditemukan"),

  // Order errors
  "CREATE_ORDER.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat membuat pesanan karena properti yang dibutuhkan tidak ada"
  ),
  "CREATE_ORDER.NOT_MEET_DATA_TYPE_SPECIFICATION": new InvariantError(
    "tidak dapat membuat pesanan karena tipe data tidak sesuai"
  ),
  "CREATE_ORDER.ITEMS_CANNOT_BE_EMPTY": new InvariantError(
    "pesanan harus memiliki minimal satu item"
  ),
  "CREATE_ORDER.ITEM_0_NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "item pesanan ke-1 tidak memiliki properti yang dibutuhkan"
  ),
  "CREATE_ORDER.ITEM_0_QTY_MUST_BE_POSITIVE": new InvariantError(
    "kuantitas item pesanan ke-1 harus lebih dari 0"
  ),
  ORDER_NOT_FOUND: new NotFoundError("pesanan tidak ditemukan"),
  ORDER_ITEM_NOT_FOUND: new NotFoundError("item pesanan tidak ditemukan"),

  // Order item state errors
  "UPDATE_ORDER_ITEM_STATE.NOT_CONTAIN_NEEDED_PROPERTY": new InvariantError(
    "tidak dapat mengubah status item karena properti yang dibutuhkan tidak ada"
  ),
  "UPDATE_ORDER_ITEM_STATE.NOT_MEET_DATA_TYPE_SPECIFICATION":
    new InvariantError(
      "tidak dapat mengubah status item karena tipe data tidak sesuai"
    ),
  "UPDATE_ORDER_ITEM_STATE.INVALID_STATE": new InvariantError(
    "status item tidak valid"
  ),
  "UPDATE_ORDER_ITEM_STATE.INVALID_ORDER_ITEM_ID": new InvariantError(
    "ID item pesanan tidak valid"
  ),

  // Menu errors
  "GET_MENU_ITEMS_BY_CATEGORY.INVALID_CATEGORY_ID": new InvariantError(
    "ID kategori tidak valid"
  ),
  MENU_ITEM_NOT_FOUND: new NotFoundError("item menu tidak ditemukan"),
  CATEGORY_NOT_FOUND: new NotFoundError("kategori tidak ditemukan"),
};

module.exports = DomainErrorTranslator;
