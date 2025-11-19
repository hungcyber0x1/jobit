import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "../../../scss/Home/ListNew.scss";
import { useDispatch, useSelector } from "react-redux";
import { newData } from "../../../admin/Slice/newSlice";

export default function ListNew() {
  const dispatch = useDispatch();
  const actionResult = async (page) => {
    await dispatch(newData(page));
  };

  useEffect(() => {
    actionResult({ page: 1 });
  }, []);

  // Sử dụng Optional Chaining để truy cập an toàn
  const news = useSelector((state) => state.news.new.data);
  const allNews = news?.rows || []; // Lấy mảng tin tức hoặc mảng rỗng nếu chưa tải

  const new1 = [];
  const new2 = [];
  const new3 = [];

  // ĐÃ SỬA LỖI LOGIC: Không cần vòng lặp 'for' phức tạp và không cần kiểm tra news.rows.length
  // Dùng slice để chia mảng an toàn và tự động.
  // LƯU Ý: Đảm bảo bạn fetch đủ số lượng tin tức (ít nhất 8 nếu bạn muốn chia 2/2/4)

  if (allNews.length > 0) {
    new1.push(...allNews.slice(0, 2)); // 2 tin đầu tiên
    new2.push(...allNews.slice(2, 4)); // 2 tin tiếp theo
    new3.push(...allNews.slice(4, 8)); // 4 tin cuối cùng (từ vị trí 4 đến 8)
  }

  return (
    <div id="news">
      <div className="heading">
        <div className="heading__title">
          <h3>
            <Link to="/news">Tin tức</Link> mới
          </h3>
        </div>
        <div className="heading__hr"></div>
      </div>
      <div className="container">
        <div className="row mb-4">
          {/* SỬA LỖI KEY: Thêm key={data.id} vào phần tử ngoài cùng trong map */}
          {new1.map((data) => (
            <div className="col-sm-6 mb-3" key={data.id}>
              <Link to={`/news/detailNew/${data.id}`}>
                <div className="news-box">
                  <div className="img-new">
                    <img src={data.avatar} alt="" />
                  </div>
                  <div className="heading p-3">
                    <strong>{data.name}</strong>
                  </div>
                  <div className="content-news">
                    <p className="text-justify">{data.samary}</p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
        <div className="row">
          {/* SỬA LỖI KEY: Thêm key={data.id} vào phần tử ngoài cùng trong map */}
          {new2.map((data) => (
            <div className="col-md-4 col-sm-6 mb-3" key={data.id}>
              <Link to={`/news/detailNew/${data.id}`}>
                <div className="news-box">
                  <div style={{ height: "190px" }}>
                    <img src={data.avatar} className="w-100 h-100" alt="" />
                  </div>
                  <div className="heading pt-1 pb-1 pl-2 pr-2">
                    <strong>{data.name}</strong>
                  </div>
                  <div className="content-news">
                    <p className="text-justify">{data.samary}</p>
                  </div>
                </div>
              </Link>
            </div>
          ))}

          <div className="col-md-4">
            <div className="row ">
              {/* SỬA LỖI KEY: Thêm key={data.id} vào phần tử ngoài cùng trong map */}
              {new3.map((data) => (
                <div className="col-md-12" key={data.id}>
                  <Link to={`/news/detailNew/${data.id}`}>
                    <div className="news-box">
                      <div className="row">
                        <div className="col-4">
                          <img src={data.avatar} className="" alt="" />
                        </div>
                        <div className="col-8">
                          <strong style={{ fontSize: ".9rem" }}>
                            {data.name}
                          </strong>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
