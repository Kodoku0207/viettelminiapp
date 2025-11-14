import React, { useState } from "react";
import { useSetRecoilState } from "recoil";
import { Button, Input, Sheet, Text } from "zmp-ui";
import { goiCuocState, openProductPickerState } from "../../state";
import { useNavigate } from "react-router-dom";
import { getPhoneNumber, openChat } from "zmp-sdk";
import { normalizePhoneNumber } from "../../utils/numberphone-check";
type GetPhoneNumberResult = { number: string } | { error: string };
const CSKH_ZALO_ID = "https://zalo.me/viettel198";
type CardGoiCuocHorizontalProps = {
  id: number;
  post_id: number;
  cuoc_phi: string;
  ma_goi: string;
  data_truy_cap: string;
  thoi_han_su_dung: string;
  ap_dung_cho: string | string[];
};

export const iconMap: Record<string, string> = {
  "Gọi điện": "https://i.postimg.cc/YhycJCKJ/phone.png",
  "Nhắn tin": "https://i.postimg.cc/sv0FtgCR/sms.png",
  TV360: "https://i.postimg.cc/rKY6vw2T/tv360.png",
  TV3604K: "https://i.postimg.cc/8jn8qzgT/tv3604k.png",
  Facebook: "https://i.postimg.cc/hf3FHtW5/facebook.png",
  Messenger: "https://i.postimg.cc/2VXpPSRJ/messenger.png",
  Tiktok: "https://i.postimg.cc/ZCDk15zS/tiktok.png",
  Youtube: "https://i.postimg.cc/XrGM364t/youtube.png",
  Mydio: "https://i.postimg.cc/PPFGB5ns/mydio.png",
  Mybox: "https://i.postimg.cc/bsFXKwcW/mybox.png",
};

function splitPrice(input: string) {
  const [price, period] = input.split("/");
  return { price, period };
}

const CardGoiCuocHorizontal = ({
  post_id,
  ma_goi,
  cuoc_phi,
  data_truy_cap,
  thoi_han_su_dung,
  ap_dung_cho,
}: CardGoiCuocHorizontalProps) => {
  const setOpenSheet = useSetRecoilState(openProductPickerState);
  const setProductInfoPicked = useSetRecoilState(goiCuocState);
  const navigate = useNavigate();
  const { price, period } = splitPrice(cuoc_phi);
  // 🆕 State quản lý Actionsheet và SĐT
  const [isOpenSheet, setIsOpenSheet] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isGettingPhone, setIsGettingPhone] = useState(false); // Trạng thái loading

  // 🆕 Hàm xử lý lấy SĐT từ Zalo
  const handleGetPhoneNumber = async () => {
    setIsGettingPhone(true);
    try {
      const result = (await getPhoneNumber({})) as GetPhoneNumberResult;

      if (result && "number" in result && result.number) {
        const normalizedNumber = normalizePhoneNumber(result.number);

        if (normalizedNumber) {
          // THÀNH CÔNG (Chuẩn hóa thành công)
          setPhoneNumber(normalizedNumber);
          console.log("Đã lấy được số điện thoại Zalo: ", normalizedNumber);
        } else {
          // LỖI: Chuẩn hóa thất bại (có thể là số bị che hoặc định dạng lạ)
          console.log(
            "Lỗi chuẩn hóa SĐT. Zalo trả về SĐT không hợp lệ: ",
            result.number
          );
          setPhoneNumber(""); // Để trống
        }
      } else {
        // THẤT BẠI: Zalo không trả về thuộc tính 'number' (Người dùng từ chối/Lỗi SDK)
        const errorResult = result as { error?: string };
        const errorMessage =
          errorResult && "error" in errorResult
            ? errorResult.error || "Người dùng từ chối hoặc lỗi không rõ."
            : "Zalo không phản hồi thuộc tính 'number' hợp lệ."; // 👈 Cập nhật thông báo

        console.log("Không thể lấy số điện thoại Zalo. Lỗi: ", errorMessage);
        setPhoneNumber("");
      }
    } catch (error) {
      console.error("Lỗi khi gọi getPhoneNumber:", error);
      setPhoneNumber("");
    } finally {
      setIsGettingPhone(false);
    }
  };
  // 🆕 Hàm mở Actionsheet và bắt đầu lấy SĐT
  const handleOpenSheet = async () => {
    setIsOpenSheet(true);
    await handleGetPhoneNumber();
  };
  // 🆕 Hàm mở Zalo Chat
  const handleOpenCSKHChat = () => {
    try {
      // Sử dụng API ZMP SDK để mở cuộc trò chuyện
      openChat({
        type: "oa", // Sử dụng 'oa' cho Official Account, hoặc 'user' cho tài khoản cá nhân
        id: CSKH_ZALO_ID,
        message: `Tôi cần hỗ trợ đăng ký gói ${ma_goi} - ${thoi_han_su_dung}.`, // Tin nhắn gợi ý
      });
    } catch (error) {
      console.error("Lỗi khi mở chat Zalo:", error);
      alert("Không thể mở cửa sổ chat. Vui lòng thử lại.");
    }
  };
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
      {/* Header */}
      <div className="bg-[#D70F23] text-white px-3 py-2 text-sm font-semibold flex justify-between items-center">
        <span>{ma_goi}</span>
        <span className="text-sm font-semibold">{thoi_han_su_dung}</span>
      </div>

      <div className="flex">
        {/* Left info */}
        <div
          className="flex-1 px-3 py-3 flex flex-col justify-center text-left truncate"
          onClick={() => navigate(`/detail-goi-cuoc/${post_id}`)}
        >
          <div className="text-xs">
            Data: <b>{data_truy_cap}</b>
          </div>

          {/* ✅ Dòng tiện ích */}
          {ap_dung_cho.length > 0 && (
            <div
              className="text-xs mt-1 line-clamp-1 text-ellipsis max-w-full "
              title={ap_dung_cho.join(", ")}
            >
              Áp dụng:{" "}
              <b className="whitespace-nowrap">{ap_dung_cho.join(", ")}</b>
            </div>
          )}

          {/*  icon list */}
          <div className="flex flex-wrap gap-2 mt-2">
            {ap_dung_cho.map((ti, idx) => (
              <div
                key={idx}
                className="w-4 h-4 rounded-full flex items-center justify-center text-[10px]"
              >
                <img src={iconMap[ti]} alt={ti} className="w-4 h-4" />
              </div>
            ))}
          </div>
        </div>

        {/* Right price + button */}
        <div className="border-l border-gray-200 px-2 py-3 flex flex-col items-center justify-center w-24">
          <div className="font-bold text-sm text-gray-800 mb-2 word-break text-center">
            <div className="price-block">
              <span className="price">{price}</span>
              <span className="period">/ {period}</span>
            </div>
          </div>

          <Button
            className="!rounded-md !px-3 chat-button"
            variant="primary"
            size="small"
            onClick={handleOpenSheet}
          >
            Đăng ký
          </Button>
        </div>
      </div>
      <Sheet
        visible={isOpenSheet}
        onClose={() => setIsOpenSheet(false)}
        autoHeight
        title="Xác nhận số điện thoại"
      >
        <div className="p-4">
          <Text className="mb-4">
            Vui lòng xác nhận hoặc nhập số điện thoại của bạn để tiếp tục đăng
            ký gói <b className="text-[#D70F23]">{ma_goi}</b>.
          </Text>
          <Input
            label="Số điện thoại"
            placeholder="Nhập số điện thoại"
            clearable
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            // 📝 Có thể thêm pattern hoặc validation cho SĐT
            className="mb-4"
          />
          {isGettingPhone && (
            <Text className="text-xs text-gray-500 mb-2">
              Đang chờ xác nhận lấy số điện thoại Zalo...
            </Text>
          )}

          <Button
            className="!rounded-md"
            variant="primary"
            fullWidth
            disabled={!phoneNumber || isGettingPhone || phoneNumber.length < 10}
          >
            Tiếp tục (Bước OTP)
          </Button>
        </div>
      </Sheet>
    </div>
  );
};

export default CardGoiCuocHorizontal;
