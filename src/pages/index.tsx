import React, { useEffect, useMemo, useCallback } from "react";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { Input, Page } from "zmp-ui";
import ButtonFixed from "../components/button-fixed/button-fixed";
import ButtonPriceFixed from "../components/button-fixed/button-price-fixed";
import CategoriesStore from "../components/categories-store";
import CardShop from "../components/custom-card/card-shop";

import { filter } from "../constants/referrence";
import { Product, wp_goi_cuoc } from "../models";
import {
  activeCateState,
  activeFilterState,
  cartState,
  cartTotalPriceState,
  searchProductState,
  storeProductResultState,
  storeState,
  goiCuocState,
  listGoicuocState,
  searchGoiCuocState,
} from "../state";
import { fetchGoiCuoc } from "../services/goicuoc";

import { useNavigate } from "react-router-dom";
import useSetHeader from "../hooks/useSetHeader";
import { changeStatusBarColor } from "../services";
import { getConfig } from "../components/config-provider";
import CardGoiCuocHorizontal from "../components/custom-card/card-goi-cuoc-horizontal";

function chunkArray<T>(arr: T[], size: number): T[][] {
  return Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
    arr.slice(i * size, i * size + size)
  );
}

const HomePage: React.FunctionComponent = () => {
  const store = useRecoilValue(storeState);
  const cart = useRecoilValue(cartState);
  const totalPrice = useRecoilValue(cartTotalPriceState);

  const [activeCate, setActiveCate] = useRecoilState<number>(activeCateState);
  const [activeFilter, setActiveFilter] =
    useRecoilState<string>(activeFilterState);
  const storeProductResult = useRecoilValue<Product[]>(storeProductResultState);
  const storeGoi_cuocResult = useRecoilValue<wp_goi_cuoc[]>(listGoicuocState);
  const setSearchProduct = useSetRecoilState(searchProductState);
  const setSearchGoiCuoc = useSetRecoilState(searchGoiCuocState);
  const navigate = useNavigate();
  const setHeader = useSetHeader();
  const setGoiCuoc = useSetRecoilState(goiCuocState);

  useEffect(() => {
    async function getData() {
      try {
        const res = await fetchGoiCuoc();
        if (Array.isArray(res)) {
          setGoiCuoc(res);
        }
      } catch (e) {
        console.log("Error fetch:", e);
      }
    }

    getData();
  }, []);

  const handleInputSearch = useCallback((text: string) => {
    setSearchGoiCuoc(text);
  }, []);

  const searchBar = useMemo(
    () => (
      <Input.Search
        placeholder="Tìm kiếm gói cước"
        onChange={(e) => handleInputSearch(e.target.value)}
        onSearch={handleInputSearch}
        className="cus-input-search"
      />
    ),
    []
  );

  useEffect(() => {
    setHeader({
      customTitle: getConfig((c) => c.template.searchBar) ? searchBar : "",
      hasLeftIcon: false,
      type: "secondary",
    });
    changeStatusBarColor("secondary");
  }, []);

  const listLoaiGoiCuoc = [
    "Tất cả gói",
    "Gói cước tháng",
    "Gói cước ngày",
    "Gói cước khác",
    "Gói cước Viettel Money",
  ];

  const searchGoiCuoc = useRecoilValue(searchGoiCuocState);

  const filteredGoiCuoc = useMemo(() => {
    if (!storeGoi_cuocResult) return [];

    let list = [...storeGoi_cuocResult];

    // ✅ Lọc theo Loại Gói
    const selectedLoai = listLoaiGoiCuoc[activeCate];

    if (selectedLoai !== "Tất cả gói") {
      list = list.filter((item) => item.loai_goi_cuoc === selectedLoai);
    }

    // ✅ Lọc theo từ khóa
    if (searchGoiCuoc) {
      list = list.filter((item) =>
        item.ma_goi.toLowerCase().includes(searchGoiCuoc.toLowerCase())
      );
    }

    return list;
  }, [storeGoi_cuocResult, activeCate, searchGoiCuoc]);

  const groupedData = useMemo(
    () => chunkArray(filteredGoiCuoc, 4),
    [filteredGoiCuoc]
  );

  return (
    <Page>
      {store && storeProductResult && (
        <>
          <div className="bg-primary">
            <CardShop storeInfo={store} />
            <CategoriesStore
              categories={listLoaiGoiCuoc}
              activeCate={activeCate}
              setActiveCate={(index) => setActiveCate(index)}
              activeFilter={activeFilter}
              setActiveFilter={setActiveFilter}
              filter={filter}
              quantity={filteredGoiCuoc.length}
            />
          </div>

          <div className="bg-gray-100 h-3" />

          <div
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-3"
            style={{ marginBottom: totalPrice > 0 ? "120px" : "0px" }}
          >
            {groupedData.map((group, index) => (
              <div
                key={index}
                className="snap-start w-[75%] flex-shrink-0 flex flex-col gap-3"
              >
                {group.map((product) => (
                  <CardGoiCuocHorizontal
                    key={product.id}
                    id={product.id}
                    data_truy_cap={product.data_truy_cap}
                    post_id={product.post_id}
                    cuoc_phi={product.cuoc_phi}
                    ma_goi={product.ma_goi}
                    thoi_han_su_dung={product.thoi_han_su_dung}
                    ap_dung_cho={product.ap_dung_cho}
                  />
                ))}
              </div>
            ))}
          </div>

          {totalPrice > 0 && (
            <>
              <ButtonPriceFixed
                quantity={cart.listOrder.length}
                totalPrice={totalPrice}
                handleOnClick={() => {
                  navigate("/finish-order");
                }}
              />

              <ButtonFixed
                listBtn={[
                  {
                    id: 1,
                    content: "Hoàn tất đơn hàng",
                    type: "primary",
                    onClick: () => {
                      navigate("/finish-order");
                    },
                  },
                ]}
                zIndex={99}
              />
            </>
          )}
        </>
      )}
    </Page>
  );
};

export default HomePage;
