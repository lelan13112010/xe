 document.addEventListener("DOMContentLoaded", function() {
            const user = JSON.parse(localStorage.getItem("currentUser"));
            const authSection = document.getElementById("auth-section");
            if(user && authSection) {
                authSection.innerHTML = `<span style="color:#D4AF37; margin-right:15px; font-size:18px; font-weight:700;">Chào, ${user.name}</span><a href="#" onclick="logout()">Đăng Xuất</a>`;
            }
        });

        function logout() {
            localStorage.removeItem("currentUser");
            window.location.reload();
        }

        window.addEventListener('scroll', function() {
            const header = document.getElementById('main-header');
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        window.addEventListener('scroll', reveal);
        function reveal() {
            var reveals = document.querySelectorAll('.reveal');
            for (var i = 0; i < reveals.length; i++) {
                var windowHeight = window.innerHeight;
                var elementTop = reveals[i].getBoundingClientRect().top;
                var elementVisible = 150;
                if (elementTop < windowHeight - elementVisible) {
                    reveals[i].classList.add('active');
                }
            }
        }
reveal();

        function toggleChat() {
            document.getElementById('chatBox').classList.toggle('open');
        }

        function sendMessage() {
            const input = document.getElementById('chatInput');
            const text = input.value.trim();
            if(!text) return;

            appendMsg(text, 'user');
            input.value = '';

            setTimeout(() => {
                let reply = "Cảm ơn Quý khách. Chuyên viên tư vấn cấp cao của Laniere de Lan sẽ liên hệ lại ngay qua số điện thoại hoặc email đăng ký trong vòng 5 phút.";
                if(text.toLowerCase().includes('xe')) {
                    reply = "Laniere de Lan hiện sẵn có các dòng siêu xe thể thao giới hạn và SUV Bespoke. Quý khách có thể xem chi tiết tại mục 'Sản Phẩm'.";
                }
                appendMsg(reply, 'bot');
            }, 1000);
        }

        function askPreset(presetText) {
            appendMsg(presetText, 'user');
            setTimeout(() => {
                appendMsg("Yêu cầu '" + presetText + "' của Quý khách đã được tiếp nhận ưu tiên. Hệ thống đang kết nối tới Giám đốc phòng Trải nghiệm khách hàng.", 'bot');
            }, 800);
        }

        function appendMsg(text, sender) {
            const container = document.getElementById('chatMessages');
            const div = document.createElement('div');
            div.className = `msg ${sender}`;
            div.innerText = text;
            container.appendChild(div);
            container.scrollTop = container.scrollHeight;
        }
  // Hàm xử lý chuyển trang mượt mà không lo vấp nhạc
        function loadPage(pageUrl) {
            fetch(pageUrl)
                .then(response => response.text())
                .then(html => {
                    // Trích xuất phần nội dung chính từ trang được gọi và chèn vào thẻ div
                    document.getElementById('page-content').innerHTML = html;
                })
                .catch(err => console.log('Lỗi tải trang:', err));
        }

        // Tự động tải trang chủ khi vừa truy cập
        window.onload = function() {
            loadPage('trangchu.html');
        };
    const cursor = document.getElementById('cursor');
    const glow = document.getElementById('cursor-glow');

    window.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        // Tạo độ trễ mượt mà cho quầng sáng theo sau
        setTimeout(() => {
            glow.style.left = e.clientX + 'px';
            glow.style.top = e.clientY + 'px';
        }, 50);
    });

    // Hiệu ứng "phình to" ra khi di chuột vào các nút bấm hoặc menu
    document.querySelectorAll('a, button, .color-dot').forEach(item => {
        item.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(2)';
            glow.style.background = 'rgba(214, 175, 55, 0.2)';
        });
        item.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            glow.style.background = 'transparent';
        });
    });