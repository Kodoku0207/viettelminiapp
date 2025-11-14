import React, { useEffect, useState } from "react";
import { Box, Icon, Page, Button } from "zmp-ui";
import { useParams } from "react-router-dom";
import { changeStatusBarColor } from "../services";
import useSetHeader from "../hooks/useSetHeader";
import { openShareSheet } from "zmp-sdk";
import { fetchDetailGoiCuocBypost_id } from "../services/goicuoc";
import { wp_posts } from "../models";

const DetailGoiCuoc = () => {
  const { post_id } = useParams();
  const setHeader = useSetHeader();

  const [data, setData] = useState<wp_posts | null>(null);

  useEffect(() => {
    async function loadData() {
      if (!post_id) return;
      const res = await fetchDetailGoiCuocBypost_id(Number(post_id));
      setData(res?.[0] ?? null);
    }
    loadData();
  }, [post_id]);

  useEffect(() => {
    setHeader({
      title: "Chi tiết gói cước",
      rightIcon: (
        <div
          onClick={() =>
            openShareSheet({
              type: "zmp",
              data: {
                path: "/",
                title: data?.ma_goi,
                description: data?.post_content?.slice(0, 80) ?? "",
              },
            })
          }
        >
          {/* <Icon icon="zi-share-external-1" /> */}
        </div>
      ),
    });
    changeStatusBarColor();
  }, [data]);

  if (!data) return null;

  // PRICE FORMAT
  let price = "";
  let period = "";
  if (data?.cuoc_phi) {
    const parts = data.cuoc_phi.split("/");
    price = parts[0] ?? "";
    period = parts[1] ?? "";
  }

  return (
    <Page>
      <div className="relative bg-[#F4F7FF] w-full pb-28 min-h-screen">
        {/* Gói tên */}
        <div className="text-center pt-6 pb-4 bg-white">
          <h1 className="text-3xl font-bold text-[#333]">{data.ma_goi}</h1>
        </div>

        {/* BOX GIÁ + THỜI GIAN */}
        <div className="bg-white mx-4 p-4 rounded-2xl shadow-sm mt-2">
          <div className="grid grid-cols-2 text-center">
            {/* Giá gói */}
            <div className="flex flex-col items-center border-r">
              <img
                className="w-10 mb-2"
                src="https://i.ibb.co/jvJnqmZx/wallet.png"
              />
              <p className="text-gray-500 text-sm">Giá gói cước</p>
              <p className="text-[22px] font-bold text-[#444]">{price}</p>
            </div>

            {/* Thời gian */}
            <div className="flex flex-col items-center">
              <img
                className="w-10 mb-2"
                src="https://i.ibb.co/xtTcvRZ8/calendar.png"
              />
              <p className="text-gray-500 text-sm">Thời gian</p>
              <p className="text-[22px] font-bold text-[#444]">
                {data.thoi_han_su_dung}
              </p>
            </div>
          </div>
        </div>

        {/* Ưu đãi */}
        <div className="bg-white mx-4 p-4 rounded-2xl shadow-sm mt-4 relative">
          <h2 className="text-center font-bold text-lg mb-3">Ưu đãi</h2>

          <div
            className="text-[15px] leading-[24px] whitespace-pre-line"
            dangerouslySetInnerHTML={{ __html: data.post_content }}
          />

          {/* Icon quà tặng 
          <img
            src="https://cdn-icons-png.flaticon.com/512/535/535239.png"
            className="absolute bottom-2 right-2 w-16 opacity-90"
          />*/}
        </div>

        {/* BUTTON FIXED */}
        <div className="fixed bottom-0 left-0 w-full px-4 py-3 bg-white shadow-[0_-3px_6px_rgba(0,0,0,0.12)]">
          <Button
            fullWidth
            className="!rounded-xl !py-4 font-bold text-lg"
            variant="primary"
          >
            Đăng ký
          </Button>
        </div>
      </div>
    </Page>
  );
};

export default DetailGoiCuoc;
