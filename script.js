document.addEventListener('DOMContentLoaded', () => {
    
    const body = document.body;
    
    // Mảng màu sắc (dùng cho chữ)
    const colors = ["#FFFFFF", "#FFD700", "#FF69B4", "#00BFFF", "#32CD32", "#FF6347"];

    // Mảng chứa cả chữ và link ảnh
    const contentArray = [
        "Chúc Mừng", "Sinh Nhật", "Happy", "Birthday", "🎉", "❤️","Phú Bà","Cháu thầy Ông Nội",
        "https://emojicdn.elk.sh/🎂", // Link ảnh bánh kem
        "https://emojicdn.elk.sh/🎈", // Link ảnh bóng bay
        "https://emojicdn.elk.sh/🎁"  // Link ảnh hộp quà
    ];
    
    // Hàm tạo ra một phần tử (chữ hoặc ảnh) rơi
    function createFallingElement() {
        
        // 1. Lấy ngẫu nhiên 1 item
        const item = contentArray[Math.floor(Math.random() * contentArray.length)];
        
        let element; 

        // 2. Kiểm tra xem item là link ảnh hay là chữ
        if (item.startsWith('http')) {
            // Nếu là link ảnh -> Tạo thẻ <img>
            element = document.createElement('img');
            element.src = item;
            const size = (Math.random() * 20 + 20) + 'px'; // Kích thước từ 20px đến 40px
            element.style.width = size;
            element.style.height = size;

        } else {
            // Nếu là chữ -> Tạo thẻ <span>
            element = document.createElement('span');
            element.innerText = item;
            element.style.color = colors[Math.floor(Math.random() * colors.length)];
            element.style.fontSize = (Math.random() * 30 + 20) + 'px'; // Cỡ chữ từ 10px đến 30px
        }

        // 3. Áp dụng các thuộc tính CSS chung
        element.classList.add('falling-text');
        
        // Vị trí ngang ngẫu nhiên
        element.style.left = Math.random() * 100 + 'vw';

        // Tốc độ rơi ngẫu nhiên
        const duration = (Math.random() * 5 + 5) + 's'; 
        element.style.animationDuration = duration;

        // Độ trễ ngẫu nhiên
        const delay = (Math.random() * 5) + 's';
        element.style.animationDelay = delay;

        // Thêm vào trang
        body.appendChild(element);

        // Xóa khi rơi xong
        element.addEventListener('animationend', () => {
            element.remove();
        });
    }

    // Tạo 50 phần tử ban đầu
    for (let i = 0; i < 50; i++) {
        createFallingElement();
    }
    
    // Tạo thêm liên tục
    setInterval(createFallingElement, 300); 
});