-- Seed data for Campaigns
INSERT INTO campaigns (id, title, description, target_amount, current_amount, start_date, end_date, is_active, receipt_prefix)
VALUES 
  ('11111111-1111-1111-1111-111111111111', '偏鄉學童營養午餐計畫', '為偏鄉地區的學童提供一整年的健康營養午餐，讓他們能安心學習、快樂成長。目前正在募集資金與部分特定物資。', 500000, 320500, CURRENT_DATE, CURRENT_DATE + INTERVAL '15 days', true, 'NT-'),
  ('22222222-2222-2222-2222-222222222222', '獨居長者寒冬送暖行動', '針對社區內缺乏照顧的獨居長輩，提供保暖衣物、日常照護耗材以及必要的資金協助，度過寒冷的冬天。', 200000, 195000, CURRENT_DATE, CURRENT_DATE + INTERVAL '5 days', true, 'EW-'),
  ('33333333-3333-3333-3333-333333333333', '急難救助醫療專案', '專為因突發意外或重大疾病而陷入經濟困境的弱勢家庭提供緊急醫療費用補助。本專案純募款，不接收物資。', 1000000, 450000, CURRENT_DATE, CURRENT_DATE + INTERVAL '30 days', true, 'MR-');

-- Seed data for Material Requests
INSERT INTO material_requests (campaign_id, item_name, description, target_qty, current_qty, unit, is_urgent, is_active)
VALUES
  ('11111111-1111-1111-1111-111111111111', '罐頭食品 (易開罐)', '偏鄉弱勢家庭物資包，效期需大於六個月。', 500, 120, '罐', false, true),
  ('22222222-2222-2222-2222-222222222222', '成人紙尿褲 (M號)', '安養院長輩日常所需，需求量大。', 100, 45, '包', true, true),
  ('22222222-2222-2222-2222-222222222222', '營養補充品 (安素/亞培)', '提供給無法正常進食的重症病患。', 50, 50, '箱', false, true),
  ('22222222-2222-2222-2222-222222222222', '輪椅 (一般型)', '供社區行動不便長者借用，需全新或九成新。', 10, 2, '台', true, true);
