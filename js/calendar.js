/* Cấu hình mốc đếm ngược và tên can chi của năm mới.
   Mốc đếm ngược là thời khắc giao thừa DƯƠNG LỊCH: 00:00:00 ngày 01/01/2027, múi giờ Việt Nam (UTC+7).
   Chuỗi ISO có kèm "+07:00" nên Date.parse cho ra đúng một thời điểm tuyệt đối,
   không phụ thuộc múi giờ của máy người dùng và không cần cộng trừ giờ thủ công. */
(function (T) {
  'use strict';

  const TARGET_ISO = '2027-01-01T00:00:00+07:00';
  const TARGET_TS = Date.parse(TARGET_ISO);
  const TARGET_YEAR = 2027;
  const TIME_ZONE = 'Asia/Ho_Chi_Minh';

  const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];

  function canChi(year) {
    const z = T.data.zodiac[(year + 8) % 12];
    const can = CAN[(year + 6) % 10];
    return { can, chi: z.chi, name: can + ' ' + z.chi, animal: z.animal, emoji: z.emoji };
  }

  const pad = (n) => String(n).padStart(2, '0');

  /** Đồng hồ giờ Việt Nam, lấy trực tiếp từ múi giờ Asia/Ho_Chi_Minh bằng Intl (không tự cộng 7 giờ). */
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIME_ZONE, hourCycle: 'h23',
    year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit'
  });
  function vnClock(ts) {
    const p = {};
    fmt.formatToParts(ts).forEach((x) => { p[x.type] = x.value; });
    return p.hour + ':' + p.minute + ':' + p.second + ' · ' + p.day + '/' + p.month + '/' + p.year;
  }

  T.calendar = { TARGET_ISO, TARGET_TS, TARGET_YEAR, TIME_ZONE, canChi, pad, vnClock };
})(window.Tet);
