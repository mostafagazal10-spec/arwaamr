-- إنشاء قاعدة البيانات
CREATE DATABASE IF NOT EXISTS team_website
  CHARACTER SET utf8 COLLATE utf8_general_ci;

USE team_website;

-- جدول الخدمات
CREATE TABLE services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  icon VARCHAR(100),
  video_url VARCHAR(500)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- جدول آراء العملاء
CREATE TABLE testimonials (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  image_url VARCHAR(500)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- جدول رسائل التواصل
CREATE TABLE contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  phone VARCHAR(50),
  message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- بيانات تجريبية للخدمات
INSERT INTO services (title, description, icon, video_url) VALUES
('توثيق الصفحات', 'نساعدك تحصل على العلامة الزرقاء بسرعة وبأمان', 'fa-check-circle', 'https://www.pexels.com/video/blue-check-verification-5719191/download/?force=true'),
('فيديوهات وصور بالذكاء الاصطناعي', 'محتوى عصري وجذاب بتقنية AI', 'fa-video', 'https://www.pexels.com/video/video-editing-and-creation-3183185/download/?force=true'),
('زيادة تفاعل ومتابعين', 'نرفع تواجدك على السوشيال ميديا ونزود التفاعل الطبيعي', 'fa-users', 'https://www.pexels.com/video/team-working-together-3184339/download/?force=true');

-- بيانات تجريبية لآراء العملاء
INSERT INTO testimonials (name, message, image_url) VALUES
('أحمد محمد', 'خدمة ممتازة وسرعة في الرد', 'https://randomuser.me/api/portraits/men/32.jpg'),
('سارة علي', 'ساعدوني أزود متابعيني بشكل كبير', 'https://randomuser.me/api/portraits/women/45.jpg'),
('محمود سمير', 'تصميمات رائعة وحملات إعلانية فعالة', 'https://randomuser.me/api/portraits/men/65.jpg');
