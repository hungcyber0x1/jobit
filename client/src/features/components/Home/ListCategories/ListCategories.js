import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { typeWorkData } from "../../../admin/Slice/typeWorkSlice";
import { GetCategoryHome } from "../../../container/Functionjs";
import "../../../scss/Home/ListCategories.scss";
import SpinLoad from "../../Spin/Spin";
import parse from "html-react-parser"; // đổi từ renderHtml

export default function ListCategories() {
  const dispatch = useDispatch();
  const typework = useSelector((state) => state.typeWorks.typeWork.data);
  const loading = useSelector((state) => state.typeWorks.loading);

  useEffect(() => {
    const fetchData = async () => {
      await dispatch(typeWorkData({ status: 1 }));
    };
    fetchData();
  }, [dispatch]);

  return (
    <div className="categori">
      <div className="container">
        <div className="heading">
          <div className="heading__title">
            <h3>Chọn việc theo nghành</h3>
          </div>
          <div className="heading__hr"></div>
        </div>
        <div className="row">
          {loading ? (
            <SpinLoad />
          ) : (
            typework &&
            GetCategoryHome(typework).map((ok, index) => (
              <div className="col-lg-3 col-md-4 col-sm-12" key={index}>
                <Link to="" className="categori__link">
                  <div className="categori__box">
                    <div className="categori__title">{ok.name}</div>
                    <div className="categori__icon">
                      {ok.icon ? parse(ok.icon) : ""}
                    </div>
                    <div className="categori__total">{ok.length} công việc</div>
                  </div>
                </Link>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
