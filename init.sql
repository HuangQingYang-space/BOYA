-- Database initialization script for Boya Scholar Education Platform

-- Create uuid-ossp extension (for generating UUIDs)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  phone VARCHAR(20) UNIQUE NOT NULL,
  student_id VARCHAR(20) UNIQUE,
  username VARCHAR(50),
  avatar_url TEXT,
  level INTEGER DEFAULT 1,
  coins INTEGER DEFAULT 0,
  is_activated BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Courses table
CREATE TABLE IF NOT EXISTS courses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(100) NOT NULL,
  description TEXT,
  price INTEGER NOT NULL,
  lessons INTEGER,
  image_url TEXT,
  tag VARCHAR(50),
  category VARCHAR(50) NOT NULL,
  tab VARCHAR(50) NOT NULL,
  hot BOOLEAN DEFAULT false,
  redeemed_count INTEGER DEFAULT 0,
  views INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Courses table (purchased/exchanged courses)
CREATE TABLE IF NOT EXISTS user_courses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  purchased_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  status VARCHAR(20) DEFAULT 'active',
  UNIQUE(user_id, course_id)
);

-- Reports table
CREATE TABLE IF NOT EXISTS reports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  core_competency DOUBLE PRECISION,
  math_score INTEGER,
  english_score INTEGER,
  chinese_score INTEGER,
  physics_score INTEGER,
  chemistry_score INTEGER,
  biology_score INTEGER,
  career_matching VARCHAR(100),
  career_recommendation VARCHAR(100),
  generated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tasks table
CREATE TABLE IF NOT EXISTS tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(100) NOT NULL,
  reward INTEGER NOT NULL,
  status VARCHAR(20) NOT NULL,
  icon VARCHAR(50) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Tasks table
CREATE TABLE IF NOT EXISTS user_tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  task_id UUID REFERENCES tasks(id) ON DELETE CASCADE,
  completed BOOLEAN DEFAULT false,
  claimed BOOLEAN DEFAULT false,
  completed_at TIMESTAMP WITH TIME ZONE,
  claimed_at TIMESTAMP WITH TIME ZONE,
  UNIQUE(user_id, task_id)
);

-- Transactions table
CREATE TABLE IF NOT EXISTS transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  type VARCHAR(20) NOT NULL,
  amount INTEGER NOT NULL,
  description TEXT,
  reference_id UUID,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Coupons table
CREATE TABLE IF NOT EXISTS coupons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  discount VARCHAR(20) NOT NULL,
  min_amount INTEGER DEFAULT 0,
  valid_until TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Coupons table
CREATE TABLE IF NOT EXISTS user_coupons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  coupon_id UUID REFERENCES coupons(id) ON DELETE CASCADE,
  is_used BOOLEAN DEFAULT false,
  used_at TIMESTAMP WITH TIME ZONE,
  acquired_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, coupon_id)
);

-- Learning Records table
CREATE TABLE IF NOT EXISTS learning_records (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  course_title VARCHAR(100) NOT NULL,
  date DATE NOT NULL,
  duration VARCHAR(20) NOT NULL,
  progress VARCHAR(10) NOT NULL,
  status VARCHAR(20) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  course_title VARCHAR(100) NOT NULL,
  coins INTEGER NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'completed',
  order_number VARCHAR(20) UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert sample tasks
INSERT INTO tasks (title, reward, status, icon) VALUES
('每日签到', 5, 'ready', 'event_available'),
('观看AI精讲视频', 10, 'ready', 'play_circle'),
('完成一次学科测评', 20, 'pending', 'quiz'),
('分享学习报告', 15, 'ready', 'share')
ON CONFLICT DO NOTHING;

-- Insert sample courses
INSERT INTO courses (title, description, price, lessons, category, tab, image_url, hot) VALUES
('AI + 数学：几何奥秘探索', 'AR辅助教学，让立体几何不再抽象', 450, 18, '数学', 'AI+ K12课程', 'https://picsum.photos/seed/math2/200/200', false),
('AI + 英语：地道口语陪练', '24小时AI老师在线纠音与情景对话', 600, 30, '英语', 'AI+ K12课程', 'https://picsum.photos/seed/english/200/200', false),
('非凡领导力：青少年综合素质', '博雅精品，提升青少年沟通与协作能力', 380, 12, '全部', '素质拓展', 'https://picsum.photos/seed/素质/200/200', false),
('STEM 学科竞赛与专业规划', '名校规划师带你规划未来的升学路径', 800, 10, '职业规划', '职业规划', 'https://picsum.photos/seed/planning/200/200', false)
ON CONFLICT DO NOTHING;

-- Insert sample user (demo account)
INSERT INTO users (phone, student_id, username, coins, is_activated) VALUES
('13800138000', '20230001', '博雅学子0000', 1000, true)
ON CONFLICT (phone) DO NOTHING;

-- Insert sample user courses
INSERT INTO user_courses (user_id, course_id) VALUES
((SELECT id FROM users WHERE phone = '13800138000'), (SELECT id FROM courses WHERE title = 'AI + 数学：几何奥秘探索')),
((SELECT id FROM users WHERE phone = '13800138000'), (SELECT id FROM courses WHERE title = 'AI + 英语：地道口语陪练'))
ON CONFLICT (user_id, course_id) DO NOTHING;

-- Insert sample report
INSERT INTO reports (user_id, core_competency, math_score, english_score, chinese_score, physics_score, chemistry_score, biology_score, career_matching, career_recommendation) VALUES
((SELECT id FROM users WHERE phone = '13800138000'), 85.5, 88, 79, 82, 91, 85, 78, '工程技术', '计算机科学')
ON CONFLICT DO NOTHING;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_phone ON users(phone);
CREATE INDEX IF NOT EXISTS idx_courses_category ON courses(category);
CREATE INDEX IF NOT EXISTS idx_courses_tab ON courses(tab);
CREATE INDEX IF NOT EXISTS idx_user_courses_user_id ON user_courses(user_id);
CREATE INDEX IF NOT EXISTS idx_reports_user_id ON reports(user_id);
CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);
CREATE INDEX IF NOT EXISTS idx_user_tasks_user_id ON user_tasks(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_user_coupons_user_id ON user_coupons(user_id);
CREATE INDEX IF NOT EXISTS idx_learning_records_user_id ON learning_records(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_order_number ON orders(order_number);

-- Function to update the updated_at column automatically
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for users and courses tables
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_courses_updated_at BEFORE UPDATE ON courses FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Grant permissions (adjust as needed)
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO postgres;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO postgres;