/* Tự động thêm tabindex="0" cho các ảnh ở trang Thư viện khi tải trang */
function addTabFocus() {
  console.log("Trang đã tải xong, đang thêm tabindex cho các ảnh...");
  let images = document.querySelectorAll(".preview");

  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }
}

/* Hiển thị ảnh và mô tả khi di chuột hoặc bấm Tab vào ảnh */
function upDate(previewPic) {
  let displayBox = document.getElementById("image");
  displayBox.innerHTML = previewPic.alt;
  displayBox.style.backgroundImage = "url('" + previewPic.src + "')";
}

/* Trả khung hiển thị về mặc định khi rời chuột hoặc rời phím Tab */
function unDo() {
  let displayBox = document.getElementById("image");
  displayBox.style.backgroundImage = "url('')";
  displayBox.innerHTML = "Di chuột hoặc bấm phím Tab vào các ảnh bên dưới để xem chi tiết.";
}