/**
 * Kiểm tra xem một số điện thoại (10 số) có phải là mạng Viettel hay không.
 *
 * @param phoneNumber Số điện thoại cần kiểm tra (ví dụ: "0987654321" hoặc "987654321").
 * @returns true nếu là mạng Viettel, ngược lại là false.
 */
export function isViettelNumber(phoneNumber: string): boolean {
  // 1. Chuẩn hóa số điện thoại:
  // - Loại bỏ khoảng trắng và các ký tự không phải số.
  // - Đảm bảo số bắt đầu bằng "0" hoặc chỉ là 9-10 số.
  let cleanedNumber = phoneNumber.replace(/\s+/g, "").replace(/[^0-9]/g, "");

  // Nếu số bắt đầu bằng "+84", thay bằng "0"
  if (cleanedNumber.startsWith("+84")) {
    cleanedNumber = "0" + cleanedNumber.substring(3);
  }

  // Nếu số không bắt đầu bằng "0" và có 9 hoặc 10 chữ số, thêm "0" vào (ví dụ: "987654321" -> "0987654321")
  if (
    !cleanedNumber.startsWith("0") &&
    (cleanedNumber.length === 9 || cleanedNumber.length === 10)
  ) {
    cleanedNumber = "0" + cleanedNumber;
  }

  // 2. Kiểm tra độ dài: Số điện thoại Việt Nam hợp lệ (sau chuẩn hóa) phải có 10 chữ số.
  if (cleanedNumber.length !== 10) {
    return false;
  }

  // 3. Định nghĩa các đầu số Viettel hiện tại (10 số):
  // Các đầu số 10 số hiện tại của Viettel:
  // 086, 096, 097, 098 (đầu số di động cũ)
  // 032, 033, 034, 035, 036, 037, 038, 039 (đầu số chuyển đổi từ 11 số)
  const viettelPrefixes = [
    "086",
    "096",
    "097",
    "098",
    "032",
    "033",
    "034",
    "035",
    "036",
    "037",
    "038",
    "039",
  ];

  // 4. Tạo biểu thức chính quy (RegEx) để kiểm tra các đầu số trên.
  // Biểu thức sẽ khớp với bất kỳ đầu số nào trong mảng viettelPrefixes.
  const viettelRegex = new RegExp(`^(${viettelPrefixes.join("|")})\\d{7}$`);

  // 5. Trả về kết quả kiểm tra
  return viettelRegex.test(cleanedNumber);
}

// --- Ví dụ sử dụng ---
/*
console.log("0987654321 (Viettel):", isViettelNumber("0987654321")); // true
console.log("0391234567 (Viettel):", isViettelNumber("0391234567")); // true
console.log("0912345678 (Vinaphone):", isViettelNumber("0912345678")); // false
console.log("0701234567 (Mobifone):", isViettelNumber("0701234567")); // false
console.log("861234567 (Thiếu 0):", isViettelNumber("861234567")); // false (Vì thiếu 1 số, sau chuẩn hóa là 9 số)
console.log("0861234567 (Có 0):", isViettelNumber("0861234567")); // true
*/
export function normalizePhoneNumber(input: string): string {
  if (!input) return "";

  // 1. Loại bỏ các ký tự không phải số
  let cleaned = input.replace(/\s+/g, "").replace(/[^0-9]/g, "");

  // 2. Xử lý tiền tố quốc tế
  if (cleaned.startsWith("84") && cleaned.length > 10) {
    // Nếu bắt đầu bằng 84 VÀ có độ dài tiềm năng (11 hoặc 12 chữ số)
    cleaned = "0" + cleaned.substring(2);
  } else if (cleaned.startsWith("+84")) {
    cleaned = "0" + cleaned.substring(3);
  }

  // 3. Chỉ trả về nếu nó là số 10 chữ số và bắt đầu bằng "0"
  if (cleaned.length === 10 && cleaned.startsWith("0")) {
    return cleaned;
  }

  // Trả về rỗng nếu không thể chuẩn hóa thành SĐT 10 số hợp lệ
  return "";
}
