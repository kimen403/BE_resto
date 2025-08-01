// ADD MODEL DARI DOMAIN YANG SUDAH DI BUAT

// const AddedComment = require('../../../Domains/comments/entities/AddedComment');
// const NewComment = require('../../../Domains/comments/entities/NewComment');

class GetMenuItemsUseCase {
  // constructor akan menerima parameter yang dikirimkan oleh dependency injection
  // Parameter adalah kumpulan fungsi yang dibutuhkan oleh use case
  // Contoh : commentRepository, threadRepository di butuhkan untuk menambahkan commentUseCase
  constructor({ menuItemsRepository }) {
    this._menuItemsRepository = menuItemsRepository;
    // this._threadRepository= threadRepository;
  }

  async execute(useCasePayload) {
    console.log("Executing GetMenuItemsUseCase with payload:");
    const menuItems = await this._menuItemsRepository.getMenuItems();
    return menuItems;
  }
}

module.exports = GetMenuItemsUseCase;
