/* ===================================================================
   XIAOMI SMART AI MIRROR - INTERACTIVE JAVASCRIPT ENGINE
   Adheres strictly to the 5 official features from the concept graphic
   =================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Drawer Toggle
  const mobileBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      mobileBtn.innerHTML = navLinks.classList.contains('active') ? '✕' : '☰';
    });
  }

  // 2. Interactive 5-Feature Explorer on Homepage
  const featureButtons = document.querySelectorAll('.mode-tab-btn[data-feature]');
  const featureImg = document.getElementById('feature-dynamic-image');
  const featureTag = document.getElementById('feature-dynamic-tag');
  const featureTitle = document.getElementById('feature-dynamic-title');
  const featureDesc = document.getElementById('feature-dynamic-desc');
  const featureSpecs = document.getElementById('feature-dynamic-specs');

  const featuresData = {
    tryon: {
      tag: "Feature 1 • Virtual Wardrobe",
      title: "AI Virtual Try-On: Instant Outfit Styling",
      desc: "Thử quần áo trực tiếp trên gương bằng AI mà không cần thay đồ thật. Mix & match nhiều kiểu trang phục nhanh chóng, nhận gợi ý outfit phù hợp theo phong cách cá nhân, dịp sử dụng và thời tiết trong ngày mà không cần cài thêm app riêng.",
      specs: [
        "Thử quần áo trực tiếp trên gương bằng AI",
        "Mix & match nhiều kiểu trang phục linh hoạt",
        "Gợi ý outfit theo phong cách, dịp sử dụng và thời tiết",
        "Hoạt động độc lập, không cần cài app riêng"
      ],
      image: "assets/hero-lifestyle.jpg"
    },
    skin: {
      tag: "Feature 2 • Skin Health Diagnostic",
      title: "AI Skin Analysis: Daily Clinical Skin Health Tracking",
      desc: "Phân tích tình trạng da chuyên sâu mỗi ngày với cảm biến quang học tích hợp: đo lường chính xác độ ẩm, lượng dầu, lỗ chân lông và các dấu hiệu mụn. Tự động đề xuất skincare routine phù hợp, kết hợp dữ liệu thời tiết và theo dõi làn da theo thời gian.",
      specs: [
        "Phân tích độ ẩm, dầu, lỗ chân lông và mụn",
        "Đề xuất skincare routine phù hợp theo ngày",
        "Tự động kết hợp dữ liệu thời tiết thực tế",
        "Theo dõi và lưu trữ biểu đồ sức khỏe làn da"
      ],
      image: "assets/skin-analysis.jpg"
    },
    music: {
      tag: "Feature 3 • Audio & Wellness",
      title: "AI Mood & Music: Soundtracks Matched to Your Vibe",
      desc: "Tự động đề xuất playlist âm nhạc theo tâm trạng, thời tiết và thời điểm trong ngày. Dễ dàng điều khiển bằng giọng nói và kết nối trực tiếp với các nền tảng nghe nhạc hàng đầu như Spotify và Apple Music.",
      specs: [
        "Đề xuất nhạc thông minh theo tâm trạng và thời tiết",
        "Điều khiển nhạc hoàn toàn bằng giọng nói rảnh tay",
        "Kết nối liền mạch với Spotify & Apple Music",
        "Hệ thống loa kép stereo âm thanh ấm áp, trong trẻo"
      ],
      image: "assets/hero-lifestyle.jpg"
    },
    smarthome: {
      tag: "Feature 4 • Mijia Ecosystem",
      title: "Xiaomi Smart Home Sync: Ambient Room Control",
      desc: "Kết nối hoàn hảo với hệ sinh thái Xiaomi Mijia. Điều khiển đèn phòng ngủ, điều hòa bằng giọng nói, hiển thị thời tiết, nhiệt độ thực tế và lịch trình cá nhân đồng bộ tức thì trên mặt gương.",
      specs: [
        "Điều khiển đèn, máy lạnh bằng giọng nói qua Mijia",
        "Hiển thị thời tiết, nhiệt độ thực tế và độ ẩm",
        "Đồng bộ lịch trình công việc và học tập mỗi sáng",
        "Tự động bật sáng khi phát hiện chuyển động lại gần"
      ],
      image: "assets/feature-overview.png"
    },
    assistant: {
      tag: "Feature 5 • Personal Companion",
      title: "AI Personal Assistant: Your Caring Morning Guide",
      desc: "Trợ lý cá nhân AI thông minh luôn bên bạn mỗi ngày. Nhận diện giọng nói, tương tác trực tiếp, nhắc nhở lịch học và lịch làm việc, đồng thời đưa ra các gợi ý outfit, skincare và chăm sóc bản thân được cá nhân hóa.",
      specs: [
        "Nhận diện giọng nói và phản hồi trực tiếp",
        "Nhắc nhở lịch học, lịch làm việc và việc cần làm",
        "Đưa ra gợi ý outfit, skincare và hoạt động phù hợp",
        "Cá nhân hóa trải nghiệm theo thói quen sinh hoạt"
      ],
      image: "assets/hero-lifestyle.jpg"
    }
  };

  if (featureButtons.length > 0 && featureImg) {
    featureButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        featureButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const key = btn.getAttribute('data-feature');
        const data = featuresData[key];

        if (data) {
          featureImg.style.opacity = '0';
          setTimeout(() => {
            featureImg.src = data.image;
            featureTag.textContent = data.tag;
            featureTitle.textContent = data.title;
            featureDesc.textContent = data.desc;
            featureSpecs.innerHTML = data.specs.map(s => `<li>✓ ${s}</li>`).join('');
            featureImg.style.opacity = '1';
          }, 200);
        }
      });
    });
  }

  // 3. Floating AI Chatbot Widget
  const chatTrigger = document.querySelector('.chatbot-trigger');
  const chatModal = document.querySelector('.chat-modal');
  const chatClose = document.querySelector('.chat-close-btn');
  const chatSend = document.querySelector('.chat-send');
  const chatInput = document.querySelector('.chat-input');
  const chatBody = document.querySelector('.chat-body');

  if (chatTrigger && chatModal) {
    chatTrigger.addEventListener('click', () => {
      chatModal.style.display = chatModal.style.display === 'flex' ? 'none' : 'flex';
      if (chatModal.style.display === 'flex' && chatInput) {
        chatInput.focus();
      }
    });

    if (chatClose) {
      chatClose.addEventListener('click', () => {
        chatModal.style.display = 'none';
      });
    }

    const sendMsg = () => {
      const text = chatInput.value.trim();
      if (!text) return;

      const userBubble = document.createElement('div');
      userBubble.className = 'chat-bubble bubble-user';
      userBubble.textContent = text;
      chatBody.appendChild(userBubble);
      chatInput.value = '';
      chatBody.scrollTop = chatBody.scrollHeight;

      setTimeout(() => {
        const botBubble = document.createElement('div');
        botBubble.className = 'chat-bubble bubble-bot';
        
        const lower = text.toLowerCase();
        if (lower.includes('try on') || lower.includes('thử đồ') || lower.includes('quần áo')) {
          botBubble.textContent = "AI Virtual Try-On cho phép bạn thử đồ trực tiếp trên gương mà không cần thay đồ thật! Gương sẽ tự mix & match và gợi ý outfit theo thời tiết.";
        } else if (lower.includes('da') || lower.includes('skin') || lower.includes('mụn') || lower.includes('ẩm')) {
          botBubble.textContent = "Tính năng AI Skin Analysis tự động quét độ ẩm, dầu, lỗ chân lông và mụn mỗi sáng, đồng thời đề xuất routine dưỡng da phù hợp!";
        } else if (lower.includes('nhạc') || lower.includes('music') || lower.includes('song')) {
          botBubble.textContent = "Gương tự đề xuất playlist Spotify/Apple Music theo tâm trạng và thời tiết, điều khiển hoàn toàn bằng giọng nói rảnh tay.";
        } else if (lower.includes('giá') || lower.includes('price') || lower.includes('cost')) {
          botBubble.textContent = "Xiaomi Smart AI Mirror có giá đặt trước ưu đãi $199 (giảm 15% so với giá gốc $249) kèm quà tặng máy rửa mặt siêu âm Xiaomi!";
        } else {
          botBubble.textContent = "Xin chào! Mình là trợ lý Xiaomi Smart Living. Bạn muốn tìm hiểu về tính năng Thử đồ AI, Phân tích da hay Đặt trước sản phẩm?";
        }
        
        chatBody.appendChild(botBubble);
        chatBody.scrollTop = chatBody.scrollHeight;
      }, 700);
    };

    if (chatSend && chatInput) {
      chatSend.addEventListener('click', sendMsg);
      chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMsg();
      });
    }
  }

  // 4. Interactive Forms
  const forms = document.querySelectorAll('form[data-interactive="true"]');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = "Đang xử lý...";
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = "Thành công! ✓ Kiểm tra email";
        btn.style.background = "#2E7D32";
        setTimeout(() => {
          form.reset();
          btn.innerHTML = originalText;
          btn.style.background = "";
          btn.disabled = false;
        }, 3000);
      }, 1000);
    });
  });
});
