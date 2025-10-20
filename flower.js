
onload = () => {
    const c = setTimeout(() => {
      document.body.classList.remove("not-loaded");
      clearTimeout(c);
    }, 1000);
  };

function handleGardenClick() {
  const flowers = document.querySelectorAll('.flower');

  // Kiểm tra thiết bị
  const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  flowers.forEach(flower => {
    // Xóa các class cũ (nếu có)
    flower.classList.remove('flower--center', 'computer-center', 'mobile-center');

    // Thêm class tùy theo thiết bị
    if (isMobile) {
      flower.classList.add('mobile-center');
    } else {
      flower.classList.add('computer-center');
    }
  });
}